const express = require('express');
const cors = require('cors');
const Groq = require('groq-sdk');
const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({ apiKey: process.env.GROQ_KEY });

app.get('/', (req, res) => res.send('Backend Live Hai!'));

app.post('/chat', async (req, res) => {
  try {
    const chat = await groq.chat.completions.create({
      messages: [{ role: 'user', content: req.body.message }],
      model: 'llama-3.3-70b-versatile',
    });
    res.json({ reply: chat.choices[0].message.content });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(10000, () => console.log('Server Started'));
