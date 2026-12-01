"use client";

import { useEffect, useState } from "react";

// Roles ko type / delete karta rehta hai
export default function Typewriter({ words }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t;
    if (!del && text === word) {
      t = setTimeout(() => setDel(true), 1700);
    } else if (del && text === "") {
      t = setTimeout(() => {
        setDel(false);
        setI((v) => v + 1);
      }, 250);
    } else {
      t = setTimeout(
        () => setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        del ? 40 : 85,
      );
    }
    return () => clearTimeout(t);
  }, [text, del, i, words]);

  return (
    <span className="typewriter">
      <span className="grad-text">{text}</span>
      <i aria-hidden="true" />
    </span>
  );
}
