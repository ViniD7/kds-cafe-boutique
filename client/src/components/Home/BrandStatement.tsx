import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Images from "@/Constants/Images/images";
import DrawnIcon from "../AnimatedIcons/DrawnIcon";

export const BrandStatement = () => {
  const { t } = useTranslation();
  return (
    <section className="relative w-full bg-[#0D0B0A] text-[#F5F2EB] py-32 md:py-44 overflow-hidden flex items-center justify-center text-center border-t border-white/10">
      {/* Background Image with Cinematic Dark Tone */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <img
          src="/images/fundoCafe.webp"
          alt="Lavouras do Caparaó sob neblina matinal"
          className="w-full h-full object-cover scale-105 filter brightness-40 contrast-125"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0A] via-[#0D0B0A]/85 to-[#0D0B0A]" />
      </div>

      {/* Content Container */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto px-4 md:px-8 relative z-10 flex flex-col items-center"
      >
        {/* Brand Logo Seal */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex items-center justify-center"
        >
          <img
            src={Images.logoKDS}
            alt="KDS Cafés Especiais"
            className="h-14 sm:h-16 w-auto object-contain filter brightness-110 drop-shadow-md"
          />
        </motion.div>

        {/* Small Tagline */}
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-gold-bright block mb-6"
        >
          {t("brandStatement.tagline", "Manifesto de Ateliê // 1969")}
        </motion.span>

        {/* Expressive Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl text-paper-cream font-normal leading-[1.1] tracking-tight max-w-3xl mb-8"
        >
          {t("brandStatement.titlePart1", "Mais do que café. Uma história cultivada nas montanhas")}{" "}
          <span className="italic text-gold-bright">
            {t("brandStatement.titlePart2", "desde 1969.")}
          </span>
        </motion.h2>

        {/* Supporting Narrative */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans text-xs sm:text-sm text-paper-sand/70 max-w-xl mb-12 font-light leading-relaxed"
        >
          {t(
            "brandStatement.narrative",
            "Convidamos você a desacelerar e experimentar o resultado de mais de meio século de devoção ao café especial. Cada xícara é a celebração pura da nobreza do Caparaó."
          )}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
        >
          <Link
            to="/produtos"
            className="px-8 py-4 bg-gold-burnished hover:bg-gold-bright text-[#0D0B0A] font-mono text-xs tracking-widest uppercase font-bold transition-all flex items-center justify-center gap-3"
          >
            <span>{t("brandStatement.ctaCatalog", "Explorar Coleção Completa")}</span>
            <span>→</span>
          </Link>

          <a
            href="https://wa.me/5528999921033?text=Ol%C3%A1%2C%20gostaria%20de%20consultoria%20com%20o%20concierge%20da%20KDS."
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-transparent hover:bg-white/5 text-paper-cream font-mono text-xs tracking-widest uppercase border border-white/20 hover:border-white/50 transition-all flex items-center justify-center gap-3 group"
          >
            <DrawnIcon name="chat" delay={1.25} duration={2.2} className="w-[18px] h-[18px] text-gold-bright group-hover:scale-105 transition-transform" />
            <span>{t("brandStatement.ctaConcierge", "Falar com o Concierge")}</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default BrandStatement;
