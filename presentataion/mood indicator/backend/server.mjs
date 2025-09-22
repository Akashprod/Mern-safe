import express from 'express';
import cors from 'cors';
import { predict, loadModel } from './modelService.mjs';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/predict', async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Text is required' });

  try {
    const result = await predict(text);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message || 'Internal error' });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  loadModel().then(() => {
    console.log('AI model loaded');
  });
});
