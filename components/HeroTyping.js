'use client'

import { useState, useEffect } from "react";

export default function TypingEffect() {
  const fullText = "Hello I'm Thiago Ruan Pereira";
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
    <div className="text-6xl md:text-7xl font-bold">
      <span className="text-gradient">{text}</span>
      <span className="blinking-cursor">|</span>
    </div>
  );
}