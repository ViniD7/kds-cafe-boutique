import React, { useEffect, useState } from "react";
import logoBase from "@/Assets/images/logo_base.webp";

interface AnimatedLogoProps {
  className?: string;
  alt?: string;
}

// Configurações da onda senoidal exata da logo original da KDS
const STRIPES = [
  { baseX: 167.0 },  // Listra da Esquerda
  { baseX: 229.5 },  // Listra do Centro
  { baseX: 292.0 },  // Listra da Direita
];

const AMPLITUDE = 11.0;     // Amplitude da curvatura da fumaça
const WAVELENGTH = 200.0;   // Comprimento de ciclo da onda
const START_Y = 7;          // Topo da fumaça
const END_Y = 189;          // Base onde toca a xícara
const HALF_WIDTH = 16.0;    // Meia-largura da listra (32px total)

// Gera o path SVG fechado da onda senoidal (Sine Wave / Cobra)
function generateSineWavePath(baseX: number, phase: number): string {
  const step = 3;
  const rightPoints: string[] = [];
  const leftPoints: string[] = [];

  // Lado direito da listra (descendo de START_Y até END_Y)
  for (let y = START_Y; y <= END_Y; y += step) {
    const angle = (2 * Math.PI * (95 - y)) / WAVELENGTH + phase;
    const centerX = baseX + AMPLITUDE * Math.sin(angle);
    rightPoints.push(`${(centerX + HALF_WIDTH).toFixed(2)} ${y}`);
  }
  // Ponto exato da base
  const endAngle = (2 * Math.PI * (95 - END_Y)) / WAVELENGTH + phase;
  const endCenterX = baseX + AMPLITUDE * Math.sin(endAngle);
  rightPoints.push(`${(endCenterX + HALF_WIDTH).toFixed(2)} ${END_Y}`);

  // Lado esquerdo da listra (subindo de END_Y até START_Y)
  for (let y = END_Y; y >= START_Y; y -= step) {
    const angle = (2 * Math.PI * (95 - y)) / WAVELENGTH + phase;
    const centerX = baseX + AMPLITUDE * Math.sin(angle);
    leftPoints.push(`${(centerX - HALF_WIDTH).toFixed(2)} ${y}`);
  }
  // Ponto exato do topo
  const startAngle = (2 * Math.PI * (95 - START_Y)) / WAVELENGTH + phase;
  const startCenterX = baseX + AMPLITUDE * Math.sin(startAngle);
  leftPoints.push(`${(startCenterX - HALF_WIDTH).toFixed(2)} ${START_Y}`);

  // Monta o polígono fechado:
  // Topo horizontal -> desce pelo lado direito -> base horizontal -> sobe pelo lado esquerdo -> fecha
  const d = `M ${leftPoints[leftPoints.length - 1]} L ${rightPoints[0]} L ${rightPoints.join(" L ")} L ${leftPoints[0]} L ${leftPoints.join(" L ")} Z`;
  return d;
}

export const AnimatedLogo: React.FC<AnimatedLogoProps> = ({
  className = "h-8 sm:h-12 w-auto",
  alt = "KDS Cafés Especiais",
}) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    let currentPhase = window.scrollY * 0.025;
    let targetPhase = window.scrollY * 0.025;
    let isTicking = false;
    let animFrame: number | null = null;

    const update = () => {
      // Suavização fluida do movimento de scroll
      currentPhase += (targetPhase - currentPhase) * 0.18;

      if (Math.abs(targetPhase - currentPhase) < 0.0005) {
        currentPhase = targetPhase;
        setPhase(currentPhase);
        isTicking = false;
        return;
      }

      setPhase(currentPhase);
      animFrame = requestAnimationFrame(update);
    };

    const handleScroll = () => {
      targetPhase = window.scrollY * 0.025;
      if (!isTicking) {
        isTicking = true;
        animFrame = requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animFrame) {
        cancelAnimationFrame(animFrame);
      }
    };
  }, []);

  return (
    <div
      className={`relative inline-block aspect-[450/554] select-none filter brightness-110 transition-transform duration-300 group-hover:scale-105 ${className}`}
      aria-label={alt}
      role="img"
    >
      {/* 1. CORPO FIXO DA LOGO (XÍCARA KDS + PRATO + TEXTO DE RODAPÉ) */}
      <img
        src={logoBase}
        alt={alt}
        className="w-full h-full object-contain pointer-events-none"
        draggable={false}
      />

      {/* 2. AS TRÊS LISTRAS DE FUMAÇA EM ONDA SENOIDAL SINCRONIZADA (SINE WAVE SMOKE) */}
      <svg
        viewBox="0 0 450 554"
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
        aria-hidden="true"
      >
        <defs>
          {/* Gradiente dourado autêntico da KDS */}
          <linearGradient id="kdsSteamGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C9B878" />
            <stop offset="50%" stopColor="#BBAA69" />
            <stop offset="100%" stopColor="#A89456" />
          </linearGradient>
        </defs>

        {STRIPES.map((stripe, idx) => (
          <path
            key={idx}
            d={generateSineWavePath(stripe.baseX, phase)}
            fill="url(#kdsSteamGold)"
            stroke="#12100E"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        ))}
      </svg>
    </div>
  );
};

export default AnimatedLogo;
