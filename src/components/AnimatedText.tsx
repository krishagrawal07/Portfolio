import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export const AnimatedText = ({ text, className = '' }: AnimatedTextProps) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const characters = text.split('');

  return (
    <p ref={ref} className={className}>
      {characters.map((char, i) => {
        const charProgress = useTransform(
          scrollYProgress,
          [0, 1],
          [0, 1]
        );

        const charOpacity = useTransform(charProgress, (progress) => {
          const charStart = i / characters.length;
          const charEnd = (i + 1) / characters.length;

          if (progress < charStart) return 0.2;
          if (progress > charEnd) return 1;

          const charLocalProgress = (progress - charStart) / (charEnd - charStart);
          return 0.2 + (1 - 0.2) * charLocalProgress;
        });

        return (
          <span key={i} className="relative">
            <span className="invisible">{char}</span>
            <motion.span
              className="absolute left-0 top-0"
              style={{ opacity: charOpacity }}
            >
              {char}
            </motion.span>
          </span>
        );
      })}
    </p>
  );
};
