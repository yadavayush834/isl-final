import React, { useState, useEffect } from 'react';

const Typewriter = ({ phrases, typingSpeed = 100, backspaceSpeed = 50, pauseDelay = 2000, onPhraseChange }) => {
  const [displayText, setDisplayText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;
    const fullText = phrases[phraseIndex];

    const type = () => {
      setDisplayText(current => {
        if (isDeleting) {
          return fullText.substring(0, current.length - 1);
        } else {
          return fullText.substring(0, current.length + 1);
        }
      });
    };

    if (!isDeleting && displayText === fullText) {
      // Pause before starting the backspace
      timeout = setTimeout(() => setIsDeleting(true), pauseDelay);
    } else if (isDeleting && displayText === '') {
      // Transition to next phrase and pause briefly before typing
      setIsDeleting(false);
      setPhraseIndex((prev) => {
        const next = (prev + 1) % phrases.length;
        onPhraseChange?.(next);
        return next;
      });
    } else {
      // Typing or Deleting
      timeout = setTimeout(type, isDeleting ? backspaceSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, phraseIndex, phrases, typingSpeed, backspaceSpeed, pauseDelay]);

  return (
    <span className="typewriter-text">
      {displayText}
      <span className="cursor">|</span>
    </span>
  );
};

export default Typewriter;
