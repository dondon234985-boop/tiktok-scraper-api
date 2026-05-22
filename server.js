const express = require('express');
const axios = require('axios');
const qs = require('qs');
const app = express();

// Render akan menentukan PORT secara otomatis lewat environment variable
const PORT = process.env.PORT || 3000;

app.get('/scrape', async (req, res) => {
    const targetUrl = req.query.url;
    if (!targetUrl) return res.status(400).json({ error: 'URL is required' });

    try {
        const response = await axios.post(
            'https://api.tikmate.app/api/lookup',
            qs.stringify({ url: targetUrl }),
            {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
                }
            }
        );

        const data = response.data;

        if (data && data.success && data.id) {
            const cleanVideoUrl = `https://tikmate.app/download/${data.token}/${data.id}.mp4?hd=1`;
            return res.json({ video_url: cleanVideoUrl });
        } else {
            return res.status(500).json({ error: 'Video tidak ditemukan atau link salah' });
        }

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Scraper API Engine running on port ${PORT}`);
});