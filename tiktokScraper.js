// tiktokScraper.js
const axios = require('axios');
const cheerio = require('cheerio');

async function fetchVideosForHashtag(hashtag) {
  const cleanTag = hashtag.replace('#', '');
  const url = `https://www.tiktok.com/tag/${encodeURIComponent(cleanTag)}`;

  const response = await axios.get(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
        '(KHTML, like Gecko) Chrome/116.0.0.0 Safari/537.36',
      'Accept-Language': 'en-US,en;q=0.9',
    },
  });

  const html = response.data;
  const $ = cheerio.load(html);

  const videos = [];

  // Find links that go to /video/...
  $('a[href*="/video/"]').each((_, el) => {
    const href = $(el).attr('href');
    if (!href) return;

    const url = href.startsWith('http') ? href : `https://www.tiktok.com${href}`;

    const img = $(el).find('img').first();
    const thumbnail = img.attr('src') || null;

    const caption = $(el).text().trim() || null;

    if (url.includes('/video/')) {
      videos.push({
        url,
        thumbnail,
        caption,
      });
    }
  });

  return videos;
}

module.exports = { fetchVideosForHashtag };
