'use client'

import { useState, useEffect } from "react";

export default function TypingEffect() {
  const fullText = "Thiago Ruan Pereira";
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText(text + fullText[index]);
        setIndex(index + 1);
      }, 100); // velocidade da digitação (ms)
      return () => clearTimeout(timeout);
    }
  }, [index, text]);

  return (
    <div className="text-6xl md:text-6xl font-bold color">
      <span className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-cyan-600 to-blue-600 dark:from-white dark:via-cyan-200 dark:to-cyan-400 bg-clip-text text-transparent">
        Hello I'm <br/>
      </span>
      <span className="bg-gradient-to-r from-gray-900 via-cyan-600 to-blue-600 dark:from-white dark:via-cyan-200 dark:to-cyan-400 bg-clip-text text-transparent">
          {text}
      </span>
    </div>
  );
}