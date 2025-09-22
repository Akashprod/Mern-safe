// modelService.mjs
import { pipeline } from '@xenova/transformers';

let sentimentPipeline = null;

// Export this function so it can be called from server.mjs
export async function loadModel() {
  sentimentPipeline = await pipeline('sentiment-analysis');
}

export async function predict(text) {
  if (!sentimentPipeline) throw new Error('Model not loaded yet');

  const results = await sentimentPipeline(text);
  return {
    sentiment: results[0].label,
    confidence: results[0].score,
  };
}
