import { useEffect, useState } from 'react';

/**
 * Custom hook that creates a typewriter effect for the given text.
 *
 * @param text - The full string that should be typed out.
 * @param speed - The typing speed in milliseconds per character (default: 20ms).
 * @returns The currently displayed portion of the text.
 */
export function useTypewriter(text: string, speed: number = 20): string {
  const [displayed, setDisplayed] = useState<string>('');

  useEffect(() => {
    // If text is empty or null, reset display and do nothing
    if (!text) {
      setDisplayed('');
      return;
    }

    // Reset displayed text when input text changes
    setDisplayed('');

    let i = 0;

    // Start the typing interval
    const interval = setInterval(() => {
      // If we haven't reached the end of the text, append the next character
      if (i < text.length) {
        setDisplayed((prev) => prev + text.charAt(i));
        i++;
      } else {
        // Stop the interval when typing is complete
        clearInterval(interval);
      }
    }, speed);

    // Cleanup: Clear interval if component unmounts or dependencies change
    return () => clearInterval(interval);
  }, [text, speed]);

  return displayed;
}