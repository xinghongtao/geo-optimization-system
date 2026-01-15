const axios = require('axios');
const cheerio = require('cheerio');

class WebParser {
  constructor() {
    this.timeout = 10000;
  }
  
  async parse(url) {
    try {
      // 获取HTML内容
      const response = await axios.get(url, {
        timeout: this.timeout,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; GEO-Parser/1.0)'
        }
      });
      
      const html = response.data;
      return this.extractStructuredData(html, url);
    } catch (error) {
      throw new Error(`解析失败: ${error.message}`);
    }
  }
  
  extractStructuredData(html, baseUrl) {
    const $ = cheerio.load(html);
    
    // 构建中间表示(IR)
    const ir = {
      metadata: {
        url: baseUrl,
        title: $('title').text() || '',
        description: $('meta[name="description"]').attr('content') || '',
        language: $('html').attr('lang') || 'en'
      },
      content: {
        sections: [],
        images: [],
        videos: []
      },
      structure: {
        headings: [],
        links: []
      }
    };
    
    // 提取标题和段落
    $('h1, h2, h3, h4, h5, h6').each((i, el) => {
      const tag = $(el).prop('tagName').toLowerCase();
      ir.structure.headings.push({
        level: parseInt(tag.replace('h', '')),
        text: $(el).text().trim(),
        id: $(el).attr('id') || null
      });
    });
    
    // 提取主要内容区域
    const mainContent = $('main, article, .content, #content').first();
    const contentSource = mainContent.length ? mainContent : $('body');
    
    // 提取文本内容（按语义块分组）
    let currentSection = null;
    
    contentSource.children().each((i, el) => {
      const $el = $(el);
      const tagName = $el.prop('tagName').toLowerCase();
      
      // 识别新的章节
      if (['h1', 'h2', 'h3'].includes(tagName)) {
        if (currentSection) {
          ir.content.sections.push(currentSection);
        }
        currentSection = {
          title: $el.text().trim(),
          paragraphs: [],
          lists: []
        };
      } 
      // 提取段落
      else if (tagName === 'p' && currentSection) {
        const text = $el.text().trim();
        if (text) {
          currentSection.paragraphs.push(text);
        }
      }
      // 提取列表
      else if (['ul', 'ol'].includes(tagName) && currentSection) {
        const items = [];
        $el.find('li').each((j, li) => {
          items.push($(li).text().trim());
        });
        if (items.length > 0) {
          currentSection.lists.push({
            type: tagName,
            items: items
          });
        }
      }
    });
    
    // 添加最后一个章节
    if (currentSection) {
      ir.content.sections.push(currentSection);
    }
    
    // 提取图片
    $('img').each((i, el) => {
      const src = $(el).attr('src');
      if (src) {
        const absoluteSrc = new URL(src, baseUrl).href;
        ir.content.images.push({
          src: absoluteSrc,
          alt: $(el).attr('alt') || '',
          caption: $(el).attr('title') || $(el).parent('figure').find('figcaption').text() || ''
        });
      }
    });
    
    // 提取视频
    $('video, iframe[src*="youtube"], iframe[src*="vimeo"]').each((i, el) => {
      const tagName = $(el).prop('tagName').toLowerCase();
      
      if (tagName === 'video') {
        const src = $(el).attr('src') || $(el).find('source').attr('src');
        if (src) {
          ir.content.videos.push({
            type: 'video',
            src: new URL(src, baseUrl).href,
            poster: $(el).attr('poster') || '',
            caption: $(el).attr('title') || ''
          });
        }
      } else if (tagName === 'iframe') {
        const src = $(el).attr('src');
        ir.content.videos.push({
          type: 'embed',
          src: src,
          platform: src.includes('youtube') ? 'youtube' : src.includes('vimeo') ? 'vimeo' : 'unknown'
        });
      }
    });
    
    return ir;
  }
}

module.exports = WebParser;