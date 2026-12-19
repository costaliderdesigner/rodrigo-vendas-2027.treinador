"use client";
import { useEffect, useState } from "react";
import Script from "next/script";

const GA = process.env.NEXT_PUBLIC_GA_ID;
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID;

/** Scripts só carregam com ID configurado E consentimento (LGPD). */
export default function Analytics() {
  const [ok, setOk] = useState<string | null>("pendente");
  useEffect(() => {
    try { setOk(localStorage.getItem("consentimento")); } catch { setOk(null); }
  }, []);
  if (!GA && !PIXEL) return null;
  const decidir = (v: string) => { try { localStorage.setItem("consentimento", v); } catch {} setOk(v); };
  return (
    <>
      {ok === null && (
        <div role="region" aria-label="Aviso de cookies" className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-lg rounded-2xl glass-dark p-4 text-sm text-white md:bottom-4">
          <p>Usamos cookies para medir visitas e melhorar os anúncios. <a href="/privacidade" className="underline">Política de privacidade</a></p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => decidir("sim")} className="rounded-full bg-white px-4 py-2 font-semibold text-ink">Aceitar</button>
            <button onClick={() => decidir("nao")} className="rounded-full border border-white/25 px-4 py-2">Recusar</button>
          </div>
        </div>
      )}
      {ok === "sim" && GA && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
          <Script id="ga">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${GA}');`}</Script>
        </>
      )}
      {ok === "sim" && PIXEL && (
        <Script id="pixel">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`}</Script>
      )}
    </>
  );
}
