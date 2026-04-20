import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  type Transition,
  type MotionProps,
} from "framer-motion";

interface RotatingTextProps {
  texts: string[];
  mainClassName?: string;
  splitLevelClassName?: string;
  rotationInterval?: number;
  staggerDuration?: number;
  staggerFrom?: "first" | "last";
  transition?: Transition;
  initial?: MotionProps["initial"];
  animate?: MotionProps["animate"];
  exit?: MotionProps["exit"];
}

const RotatingText: React.FC<RotatingTextProps> = ({
  texts,
  mainClassName = "",
  splitLevelClassName = "",
  rotationInterval = 2000,
  staggerDuration = 0.05,
  initial = { y: "100%" },
  animate = { y: 0 },
  exit = { y: "-120%" },
  transition = { type: "spring", damping: 30, stiffness: 400 },
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % texts.length);
    }, rotationInterval);
    return () => clearInterval(interval);
  }, [texts.length, rotationInterval]);

  const currentText = texts[currentIndex];

  return (
    <div className={`flex overflow-hidden ${mainClassName}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentText}
          className={`flex ${splitLevelClassName}`}
          initial={initial}
          animate={animate}
          exit={exit}
          transition={{ ...transition, duration: staggerDuration }}
        >
          {currentText}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default RotatingText;
