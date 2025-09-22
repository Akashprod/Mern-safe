import { useState } from 'react';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch('/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Unknown error');
      } else {
        setResult(data);
      }
    } catch {
      setError('Network error');
    }
    setLoading(false);
  }

  return (
    <main style={{ padding: 20, maxWidth: 600, margin: 'auto', fontFamily: 'Arial' }}>
      <h1>AI Sentiment Classifier</h1>
      <form onSubmit={handleSubmit}>
        <textarea
          rows={5}
          style={{ width: '100%', fontSize: 16, padding: 10 }}
          value={text}
          placeholder="Enter text here..."
          onChange={e => setText(e.target.value)}
          disabled={loading}
        />
        <button
          type="submit"
          style={{ marginTop: 10, padding: '10px 20px', fontSize: 16 }}
          disabled={loading}
        >
          {loading ? 'Analyzing...' : 'Predict'}
        </button>
      </form>

      {error && <p style={{ color: 'red', marginTop: 10 }}>{error}</p>}

      {result && (
        <div style={{ marginTop: 20 }}>
          <strong>Sentiment:</strong> {result.sentiment} <br />
          <strong>Confidence:</strong> {(result.confidence * 100).toFixed(2)}%
        </div>
      )}
    </main>
  );
}
