"use client";
import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import { ArrowRight, Camera } from "lucide-react";
import { site } from "@/config/site";
import { useLead } from "./LeadDialog";

export function Cta({ children, origem, className = "" }: { children: ReactNode; origem: string; className?: string }) {
  const abrir = useLead();
  return (
    <button onClick={() => abrir(origem)} className={`group inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-accent px-7 py-4 text-sm font-extrabold uppercase tracking-wide text-ink transition hover:brightness-110 active:scale-[.98] ${className}`}>
      {children}
      <ArrowRight size={18} className="shrink-0 transition group-hover:translate-x-1" />
    </button>
  );
}

/** Foto real quando configurada; senão, espaço identificado (só no rascunho). */
export function Foto({ src, alt, pedido, className = "", priority = false, sizes = "(min-width: 1024px) 50vw, 100vw", position = "center" }:
  { src: string; alt: string; pedido: string; className?: string; priority?: boolean; sizes?: string; position?: string }) {
  return (
    <div className={`relative overflow-hidden bg-graphite ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} quality={90} className="object-cover" style={{ objectPosition: position }} />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_20%,#34343b_0%,#141417_55%,#0a0a0b_100%)]">
          <span aria-hidden className="absolute inset-0 grid place-items-center text-[min(34vw,15rem)] font-extrabold tracking-tighter text-white/[.04]">RF</span>
          {site.rascunho && (
            <p className="absolute left-4 top-4 flex max-w-[80%] items-center gap-2 rounded-full border border-dashed border-white/30 px-3 py-1.5 text-xs text-white/70">
              <Camera size={14} className="shrink-0" /> {pedido}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export function Pendente({ children }: { children: ReactNode }) {
  if (!site.rascunho) return null;
  return <span className="inline-block rounded-md border border-dashed border-current px-2 py-0.5 text-xs font-medium opacity-60">{children}</span>;
}

/** Entrada suave. Sem JavaScript o conteúdo continua visível. */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("oculto");
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.remove("oculto"); o.disconnect(); } });
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}
