import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

interface TypewriterProps {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
  className?: string;
  cursorColor?: string;
  startDelay?: number;
  showCursor?: boolean;
}

export const Typewriter: React.FC<TypewriterProps> = ({
  words,
  typingSpeed = 70,
  deletingSpeed = 40,
  pauseTime = 2000,
  className = '',
  cursorColor = '#C99B6D',
  startDelay = 0,
  showCursor = true,
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '0px 0px -40px 0px' });
  const [hasStarted, setHasStarted] = useState(false);

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (isInView && !hasStarted) {
      const delayTimer = setTimeout(() => {
        setHasStarted(true);
      }, startDelay);
      return () => clearTimeout(delayTimer);
    }
  }, [isInView, hasStarted, startDelay]);

  useEffect(() => {
    if (!hasStarted) return;
    const fullText = words[currentWordIndex] || '';

    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      // Typing phase
      if (currentText.length < fullText.length) {
        timer = setTimeout(() => {
          setCurrentText(fullText.slice(0, currentText.length + 1));
        }, typingSpeed);
      } else {
        // Finished typing word, pause before deleting
        if (words.length > 1) {
          timer = setTimeout(() => {
            setIsDeleting(true);
          }, pauseTime);
        }
      }
    } else {
      // Deleting phase
      if (currentText.length > 0) {
        timer = setTimeout(() => {
          setCurrentText(fullText.slice(0, currentText.length - 1));
        }, deletingSpeed);
      } else {
        // Finished deleting, move to next word
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timer);
  }, [hasStarted, currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

  // Show cursor only when actively typing or cycling, and never when before start or when disabled
  const shouldRenderCursor = showCursor && hasStarted && currentText.length > 0;

  return (
    <span ref={containerRef} className={`inline-flex items-center ${className}`}>
      <span>{currentText}</span>
      {shouldRenderCursor && (
        <span
          className="inline-block w-[2px] h-[0.9em] ml-1 align-middle animate-pulse"
          style={{ backgroundColor: cursorColor }}
        />
      )}
    </span>
  );
};

export default Typewriter;

