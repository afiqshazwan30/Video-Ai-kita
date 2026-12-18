const express = require('express');
const cors = require('cors');
const Replicate = require('replicate');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const replicate = new Replicate({
    auth: process.env.REPLICATE_API_TOKEN,
});

app.get('/', (req, res) => {
    res.json({ status: 'ok', message: 'Pelayan Backend Video AI aktif.' });
});

app.post('/api/generate-video', async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'Prompt (arahan teks) diperlukan.' });
        }

        const output = await replicate.run(
            "lightricks/ltx-video:8c47da666861d081eeb4d1261853087de23923a268a69b63febdf5dc1dee08e4",
            {
                input: {
                    prompt: prompt,
                    aspect_ratio: "16:9",
                    negative_prompt: "low quality, worst quality, deformed, distorted"
                }
            }
        );

        const videoUrl = Array.isArray(output) ? output[0] : output;
        res.json({ success: true, videoUrl });
    } catch (error) {
        console.error("Ralat penjanaan video:", error);
        res.status(500).json({
            success: false,
            error: 'Gagal menjana video AI. Sila semak API Key dan baki kredit Replicate anda.'
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Pelayan Backend Video AI berjalan di port ${PORT}`);
});


