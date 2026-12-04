"use client";

import { useEffect, useState } from "react";
import { typingWords } from "@/data/portfolio";

const TYPE_SPEED = 100;
const DELETE_SPEED = 50;
const PAUSE_BEFORE_DELETE = 2000;
const PAUSE_BEFORE_TYPE = 500;

export default function TypingText({ words = typingWords }: { words?: string[] }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    let delay = deleting ? DELETE_SPEED : TYPE_SPEED;
    let next: () => void;

    if (!deleting && charCount === word.length) {
      delay = PAUSE_BEFORE_DELETE;
      next = () => setDeleting(true);
    } else if (deleting && charCount === 0) {
      delay = PAUSE_BEFORE_TYPE;
      next = () => {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      };
    } else {
      next = () => setCharCount((c) => c + (deleting ? -1 : 1));
    }

    const id = setTimeout(next, delay);
    return () => clearTimeout(id);
  }, [charCount, deleting, wordIndex, words]);

  return (
    <>
      <span>{words[wordIndex].slice(0, charCount)}</span>
      <span aria-hidden className="ml-0.5 inline-block animate-blink font-normal text-accent">
        |
      </span>
    </>
  );
}
