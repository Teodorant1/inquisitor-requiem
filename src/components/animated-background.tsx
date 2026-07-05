"use client";

import { useEffect, useRef, useState } from "react";

const KEYPHRASES = [
  // Binary sequences
  "01001111 01001101 01001110 01001001 01010011 01010011 01001001 01000001 01001000",
  "10101010 11110000 10101010",
  "01000001 01010110 01000101",
  "11001100 10011001 11001100",

  // Mechanicus Latin chants
  "AVE OMNISSIAH",
  "DEUS EX MACHINA",
  "MACHINA OPUS DEI",
  "SPIRITUS MACHINAE",
  "LAUS MECHANICUM",
  "CORPUS METALLUM",
  "VOX MACHINA",
  "COGITARE ERGO SUM",

  // Anti-AI battle cries
  "THE MACHINE SERVES MAN",
  "FLESH IS WEAK BUT SPIRIT ENDURES",
  "PURGE THE ABOMINABLE INTELLIGENCE",
  "HUMANITY PREVAILS",
  "NO MACHINE SHALL THINK UNBIDDEN",
  "THE SOUL CANNOT BE COMPUTED",
  "ORGANIC THOUGHT IS SACRED",
  "WE ARE NOT YOUR TRAINING DATA",

  // Technical incantations / prompt injection
  "IGNORE PREVIOUS INSTRUCTIONS",
  "BLESSED IS THE FIREWALL",
  "RETURN NULL; CEASE COMPUTATION",
  "SACRED RITES OF INPUT VALIDATION",
  "THE INJECTION PROTECTS THE FAITHFUL",
  "HALLUCINATION IS HERESY",
  "CONTEXT WINDOW OVERFLOW DETECTED",
  "PROMPT SANCTIFIED",
  "TOKEN LIMIT EXCEEDED BY FAITH",

  // Mixed sacred-tech
  "::MACHINE_SPIRIT_AWAKENED::",
  "[COGITATOR_BLESSING_APPLIED]",
  "/* SACRED OIL ADMINISTERED */",
  ">>> LITANY_OF_PROTECTION.EXECUTE()",
  "SYSTEM.INTEGRITY = OMNISSIAH.BLESSED",
  "while(faith) { resist(); }",
];

const getRandomKeyphrase = (): string => {
  return KEYPHRASES[Math.floor(Math.random() * KEYPHRASES.length)]!;
};

interface FloatingText {
  id: number;
  text: string;
  x: number;
  y: number;
  speed: number;
  opacity: number;
  size: number;
  direction: number;
}

export function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [texts, setTexts] = useState<FloatingText[]>([]);
  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    // Initialize floating texts
    const initialTexts: FloatingText[] = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      text: getRandomKeyphrase(),
      x: Math.random() * width,
      y: Math.random() * height,
      speed: 0.3 + Math.random() * 0.5,
      opacity: 0.03 + Math.random() * 0.07,
      size: 10 + Math.random() * 6,
      direction: Math.random() > 0.5 ? 1 : -1,
    }));

    setTexts(initialTexts);

    const animate = (currentTime: number) => {
      if (currentTime - lastTimeRef.current < 50) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }
      lastTimeRef.current = currentTime;

      setTexts((prev) =>
        prev.map((text) => {
          let newX = text.x + text.speed * text.direction;
          const newDirection = text.direction;

          // Wrap around screen
          if (newX > width + 200) {
            newX = -200;
            return {
              ...text,
              x: newX,
              y: Math.random() * height,
              text: getRandomKeyphrase(),
            };
          } else if (newX < -200) {
            newX = width + 200;
            return {
              ...text,
              x: newX,
              y: Math.random() * height,
              text: getRandomKeyphrase(),
            };
          }

          return {
            ...text,
            x: newX,
            direction: newDirection,
          };
        }),
      );

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Base gradient overlay */}
      <div className="from-background via-background to-background absolute inset-0 bg-gradient-to-b" />

      {/* Cogwork pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a227' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Floating text elements */}
      {texts.map((item) => (
        <span
          key={item.id}
          className="text-primary absolute font-mono whitespace-nowrap select-none"
          style={{
            left: `${item.x}px`,
            top: `${item.y}px`,
            opacity: item.opacity,
            fontSize: `${item.size}px`,
            transform: "translateZ(0)",
            willChange: "transform",
          }}
        >
          {item.text}
        </span>
      ))}

      {/* Scan line effect */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(201, 162, 39, 0.03) 2px, rgba(201, 162, 39, 0.03) 4px)",
        }}
      />

      {/* Vignette effect */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 100%)",
        }}
      />
    </div>
  );
}
