import React, { useState } from "react";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";
import { askAI } from "./openai";
import "./App.css"; // make sure styles are in App.css

function QuestionForm() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleAsk = async () => {
    setError("");
    setMessage("");
    try {
      if (!question.trim()) {
        setError("⚠️ Please enter a question.");
        return;
      }

      const aiAnswer = await askAI(question);
      setAnswer(aiAnswer);

      await addDoc(collection(db, "questions"), {
        text: question,
        answer: aiAnswer,
        createdAt: new Date()
      });

      setMessage("✅ Q&A saved to Firestore!");
      setQuestion("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="form-box">
      <h2>Ask a Question</h2>
      <input
        type="text"
        placeholder="Type your question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="input-field"
      />
      <div className="button-group">
        <button onClick={handleAsk} className="btn">Ask AI</button>
      </div>

      {error && <p className="error-text">{error}</p>}
      {message && <p className="success-text">{message}</p>}

      {answer && (
        <div className="answer-box">
          <h3>Answer:</h3>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default QuestionForm;
