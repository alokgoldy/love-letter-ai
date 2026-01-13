import { useState } from "react";
import { useTypewriter } from "./hooks/useTypewriter";
import type { GroqResponse } from "./types/groq";

export default function App() {
  const [name, setName] = useState<string>("");
  const [memory, setMemory] = useState<string>("");
  const [feeling, setFeeling] = useState<string>("");
  const [letter, setLetter] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [privateMode, setPrivateMode] = useState<boolean>(true);

  const typedLetter: string = useTypewriter(letter);

  const generateLetter = async (): Promise<void> => {
    setLoading(true);
    setError(null);
    setLetter("");

    const prompt: string = `
Write a romantic, heartfelt love letter.

Name: ${name}
Memory: ${memory}
Feeling: ${feeling}

Tone: Emotional, honest, human.
Length: 2–3 paragraphs.
`;

    try {
      const res: Response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [{ role: "user", content: prompt }],
          }),
        }
      );

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Error: ${res.status} ${res.statusText} - ${errorText}`);
      }

      const data: GroqResponse = await res.json();
      
      if (!data.choices?.[0]?.message?.content) {
        throw new Error("Invalid response from AI");
      }

      setLetter(data.choices[0].message.content);
    } catch (err) {
      console.error(err);
      setError("Failed to generate letter. Please check your API key and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>💖 Love Letter Builder</h2>

      <input
        placeholder="Name"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setName(e.target.value)
        }
      />

      <textarea
        placeholder="Special memory"
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
          setMemory(e.target.value)
        }
      />

      <input
        placeholder="Feeling"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setFeeling(e.target.value)
        }
      />

      <label>
        <input
          type="checkbox"
          checked={privateMode}
          onChange={() => setPrivateMode(!privateMode)}
        />{" "}
        🔐 Private mode
      </label>

      <br />
      <br />

      {error && <div style={{ color: "red", marginBottom: "1rem" }}>{error}</div>}

      <button className="primary" onClick={generateLetter}>
        Generate ❤️
      </button>

      {letter && (
        <button onClick={generateLetter}>
          🔁 Regenerate
        </button>
      )}

      {loading && <div className="heart-loader">❤️</div>}

      {letter && (
        <>
          <pre>{typedLetter}</pre>

          <button onClick={() => navigator.clipboard.writeText(letter)}>
            Copy
          </button>

          <button
            onClick={() => {
              const blob = new Blob([letter], { type: "text/plain" });
              const a = document.createElement("a");
              a.href = URL.createObjectURL(blob);
              a.download = "love-letter.txt";
              a.click();
            }}
          >
            Download
          </button>
        </>
      )}

      <small>We don’t store or track anything ❤️</small>
    </div>
  );
}
