"use client";

import { useEffect } from "react";
import Link from "next/link";

const PETALS = ["🌸", "🌺", "🌷", "💮"];

export function Hero() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hero = document.getElementById("hero-section");
    if (!hero) return;

    for (let i = 0; i < 12; i++) {
      const p = document.createElement("span");
      p.className = "absolute top-[-30px] pointer-events-none opacity-0";
      p.style.animation = `fall ${7 + Math.random() * 8}s linear infinite`;
      p.style.animationDelay = `${Math.random() * 9}s`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.fontSize = `${0.8 + Math.random() * 0.9}rem`;
      p.textContent = PETALS[i % PETALS.length];
      hero.appendChild(p);
    }
  }, []);

  return (
    <section
      id="hero-section"
      className="relative max-w-site mx-auto px-6 pt-[70px] pb-[90px] grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center overflow-hidden"
    >
      <div className="text-center lg:text-left">
        <span className="inline-flex items-center gap-2 bg-sage-mist text-sage-deep px-4 py-1.5 rounded-full text-[0.82rem] font-semibold mb-5">
          🚚 მიტანა თბილისში იმავე დღეს
        </span>
        <h1 className="text-[clamp(2.2rem,4.6vw,3.6rem)] mb-4">
          ყვავილები, რომლებსაც{" "}
          <span className="text-rose-deep relative whitespace-nowrap">
            შენ აწყობ
            <span className="absolute left-0 right-0 bottom-1.5 h-[0.34em] bg-rose-mist -z-10 rounded" />
          </span>
        </h1>
        <p className="text-ink-soft text-[1.05rem] max-w-[46ch] mx-auto lg:mx-0 mb-8">
          აირჩიე მზა თაიგული ან ააწყვე შენი საკუთარი — მხოლოდ იმ ყვავილებით,
          რომლებიც დღეს ახალი შემოვიდა მაღაზიაში.
        </p>
        <div className="flex gap-3.5 flex-wrap justify-center lg:justify-start">
          <Link
            href="/builder"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-sage-deep text-white font-semibold text-[0.95rem] shadow-card hover:-translate-y-0.5 hover:shadow-lift transition-all"
          >
            💐 ააწყვე თაიგული
          </Link>
          <Link
            href="/#catalog"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-paper text-ink border-[1.5px] border-ink/15 font-semibold text-[0.95rem] hover:-translate-y-0.5 transition-all"
          >
            მზა თაიგულები
          </Link>
        </div>
      </div>

      <div className="relative grid place-items-center">
        <div className="absolute w-[min(360px,70vw)] aspect-square rounded-full bg-[radial-gradient(circle,#F6EAEA_0%,transparent_70%)] -z-10" />
        <div className="text-[clamp(7rem,15vw,11rem)] animate-sway drop-shadow-[0_24px_40px_rgba(165,98,108,0.25)]">
          💐
        </div>
      </div>
    </section>
  );
}
