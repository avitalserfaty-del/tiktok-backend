// server.js
const express = require('express');
const { generateHashtags } = require('./hashtagGenerator');
const { fetchVideosForHashtag } = require('./tiktokScraper');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/tiktok-videos', async (req, res) => {
  try {
    const productName = req.query.productName;
    if (!productName) {
      return res.status(400).json({ error: 'productName query param is required' });
    }

    const hashtags = generateHashtags(productName);
    const limitedHashtags = hashtags.slice(0, 4); // avoid too many requests

    const allVideos = [];
    const seenUrls = new Set();

    for (const tag of limitedHashtags) {
      const videos = await fetchVideosForHashtag(tag);

      for (const v of videos) {
        if (!seenUrls.has(v.url)) {
          seenUrls.add(v.url);
          allVideos.push({
            ...v,
            hashtag: tag,
          });
        }
      }
    }

    res.json({
      productName,
      hashtags: limitedHashtags,
      videos: allVideos.slice(0, 20), // limit to 20 videos
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch TikTok videos' });
  }
});

app.get('/', (req, res) => {
  res.send('TikTok backend is running');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
