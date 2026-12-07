import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  /**
   * Optional Gemini wording enhancement for the Smile & Skin Planner.
   * Uses server-side GEMINI_API_KEY if configured; returns 204 if unavailable
   * so the frontend always falls back cleanly to its deterministic generator.
   */
  app.post('/api/planner-enhance', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(204).end();
      return;
    }

    try {
      const { concern, duration, ageGroup, preferredTime } = req.body ?? {};
      if (!concern || typeof concern !== 'string') {
        res.status(400).json({ error: 'Invalid planner input' });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Patient pre-visit context:
Concern: ${concern}
Duration: ${String(duration || 'Not specified')}
Age Group: ${String(ageGroup || 'Adult')}
Preferred Visit Time: ${String(preferredTime || 'Afternoon')}

Provide a calm, reassuring, non-diagnostic consultation preview.`,
        config: {
          systemInstruction:
            'You write calm, trustworthy patient pre-visit previews for a dental and facial esthetics clinic in Agra, India. NEVER diagnose, NEVER promise cures or painless guarantees, and NEVER recommend medications. Keep language warm, plain, and concise.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              consultationType: {
                type: Type.STRING,
                description: 'Short plain-language name of the consultation type.',
              },
              whatDoctorMayExamine: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2 to 3 calm bullet points on what the doctor usually checks.',
              },
              visibleCareTip: {
                type: Type.STRING,
                description: 'One gentle, safe general hygiene or comfort tip until the visit.',
              },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch {
      res.status(204).end();
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer();
