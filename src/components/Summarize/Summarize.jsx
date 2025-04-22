import React, { useState } from 'react';
import './Summarizer.css';

const Summarizer = () => {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  const apiKey = '2a2fd374591b21b6ee17a861a40b4fb5'; // Replace with your AYLIEN API key
  const appId = '7aa29839'; // Replace with your AYLIEN App ID

  const handleSummarize = async () => {
    setLoading(true);
    setSummary(''); // Clear previous summary

    try {
      const response = await fetch('https://api.aylien.com/api/v1/summarize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-AYLIEN-TextAPI-Application-ID': appId,      // Ensure this is correctly set
          'X-AYLIEN-TextAPI-Application-Key': apiKey,    // Ensure this is correctly set
        },
        body: JSON.stringify({
          text: text,
          title: "Summary Request",
          sentences_number: 3, // Number of sentences in the summary
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.sentences) {
          setSummary(data.sentences.join(' '));
        } else {
          throw new Error('No summary found');
        }
      } else {
        throw new Error('Failed to fetch summary');
      }
    } catch (error) {
      console.error("Error summarizing the text:", error);
      setSummary('Error summarizing the text. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="summarizer-container">
      <h1>Paragraph Summarizer</h1>
      <textarea
        rows="10"
        cols="50"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to summarize..."
      />
      <button onClick={handleSummarize} disabled={loading}>
        {loading ? 'Summarizing...' : 'Summarize'}
      </button>
      {summary && (
        <div className="summary">
          <h2>Summary:</h2>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
};

export default Summarizer;
