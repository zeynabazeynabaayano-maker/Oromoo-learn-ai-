const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

app.get('/health', (req, res) => {
  res.json({
    status: 'success',
    app: 'Oromoo Learn AI',
    founder: 'Abdurezak Bariso Shukeri'
  });
});

app.post('/api/chat', async (req, res) => {
  try {
    const { question, language, subject, responseLength } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({ error: 'Maaloo gaaffii kee barreessi.' });
    }

    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return res.status(500).json({ error: 'Gemini API Key hin jiru.' });
    }

    const prompt = `Ati Oromoo Learn AI barsiisaa AI dha.
Afaan gaaffii fayyadamaa ofumaan adda baasi.
Yoo Afaan Ingiliziitiin gaafate, Afaan Ingiliziitiin deebisi.
Yoo Afaan Oromootiin gaafate, Afaan Oromootiin deebisi.
Yoo afaan biraatiin gaafate, afaan sanaan deebisi.
Afaan filatame: ${language || "auto"}
Mata duree: ${subject || "Waliigalaa"}
AI gargaaraa waliigalaa dha; barnoota KG hanga Yunivarsiitii fi beekumsa addunyaa irratti deebii kenni.
Hamma deebii: ${responseLength === "detailed" ? "Bal’inaan ibsi, fakkeenya dabaladhu." : "Gabaabaa fi ifa ta’i."}
Yoo gaafatame, hundeessaan Oromoo Learn AI Abdurezak Bariso Shukeri dha.
Dhugaa hin uumini; yoo hin beekne ifatti ibsi.
Gaaffii: ${question}`;

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': key
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 512 }
        }),
        signal: AbortSignal.timeout(45000)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error('Google API error:', response.status, data);
      return res.status(502).json({
        error: 'Google AI deebii kennuu dide. Irra deebi’i.'
      });
    }

    const answer = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || '')
      .join('');

    if (!answer) {
      return res.status(502).json({ error: 'Deebiin AI hin argamne.' });
    }

    res.json({ status: 'success', answer });

  } catch (error) {
    console.error('Chat error:', error.message);
    res.status(500).json({ error: 'Rakkoo AI: ' + error.message });
  }
});

app.get('/api/lessons', (req, res) => {
  const data = require('./lessons.json');
  res.json(data.lessons);
});

app.listen(3001, '127.0.0.1', () => {
  console.log('Oromoo Learn AI API hojjechaa jira!');
});
