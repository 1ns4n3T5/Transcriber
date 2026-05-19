import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { YoutubeTranscript } from 'youtube-transcript';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for transcriptions
  app.post('/api/transcribe', async (req, res) => {
    try {
      const { url } = req.body;
      if (!url) {
        return res.status(400).json({ error: 'URL is required' });
      }

      // Provide better error handling given YouTube's constraints on transcripts
      try {
        const transcript = await YoutubeTranscript.fetchTranscript(url);
        res.json({ transcript: transcript.map(t => t.text).join(' ') });
      } catch (ytError: any) {
        console.error('YouTube transcript error:', ytError.message);
        res.status(400).json({ error: typeof ytError.message === 'string' ? ytError.message : 'Transcript not available for this video' });
      }

    } catch (error) {
      console.error('Server error:', error);
      res.status(500).json({ error: 'Internal server error while processing request' });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
