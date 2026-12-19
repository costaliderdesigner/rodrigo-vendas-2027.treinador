import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = site.seo.title;

export default function Og() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0a0a0b", color: "#fff" }}>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#ff5a1f" }}>{site.nome.toUpperCase()}</div>
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1.05, maxWidth: 940 }}>Seu próximo nível não acontece por acaso.</div>
        <div style={{ display: "flex", fontSize: 28, color: "#aaa" }}>{site.assinatura}</div>
      </div>
    ),
    size,
  );
}
