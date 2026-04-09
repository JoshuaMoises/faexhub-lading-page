"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "../ui/Button";
import { heroStats } from "@/lib/data";
import { Users, BookOpen, Star, Sparkles } from "lucide-react";
export default function HeroBanner() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.7], [1, 0.92]);

  const floatingBubbles = [
    { label: "Alunos", value: "500+", icon: Users, pos: "top-[20%] left-[5%] md:left-[10%]" },
    { label: "Interações", value: "10.000+", icon: Star, pos: "top-[15%] right-[5%] md:right-[10%]" },
    { label: "Conteúdos", value: "1.200+", icon: BookOpen, pos: "bottom-[35%] left-[2%] md:left-[8%]" },
    { label: "Gratuito", value: "100%", icon: Sparkles, pos: "bottom-[45%] right-[2%] md:right-[8%]" },
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden">
      <motion.div style={{ y: bgY }} className="absolute inset-0 hero-gradient opacity-95" />

      <motion.div style={{ y: bgY }} className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </motion.div>

      <div className="absolute inset-0 max-w-7xl mx-auto pointer-events-none hidden sm:block">
        {floatingBubbles.map((bubble, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -15, 0]
            }}
            transition={{
              duration: 1,
              delay: 0.5 + i * 0.2,
              y: {
                duration: 3 + i,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            className={`absolute z-20 flex items-center gap-3 p-3 rounded-2xl border ${bubble.pos}`}
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              borderColor: "rgba(255, 255, 255, 0.15)",
              boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.2)",
            }}
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/10">
              <bubble.icon className="w-4 h-4 text-accent" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white leading-none">{bubble.value}</p>
              <p className="text-[10px] text-white/60 font-medium uppercase mt-0.5">{bubble.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        style={{ y: textY, opacity, scale }}
        className="container mx-auto px-6 relative z-10 pt-24"
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8 bg-white/10 backdrop-blur-md border-white/20"
          >
            <span className="text-sm font-medium text-primary-foreground/90">
              A rede social acadêmica que faltava
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-primary-foreground leading-tight mb-6"
          >
            Conecte-se. <br />
            <span className="text-accent">Compartilhe.</span> Aprenda.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto"
          >
            FAEX HUB é a rede social que conecta alunos e professores para
            compartilhar experiências, conteúdos e momentos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button variant="accent" size="lg" className="px-8 py-6">Acessar Agora</Button>
            <Button variant="hero-outline" size="lg" className="px-8 py-6">Saiba Mais</Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto relative z-30"
          >
            {heroStats.map((stat, i) => (
              <motion.div
                key={i}
                className="text-center"
              >
                <stat.icon className="w-6 h-6 text-accent mx-auto mb-2" />
                <p className="text-2xl font-display font-bold text-primary-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-primary-foreground/60 uppercase tracking-wider font-semibold">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-20">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
}