import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, AlertTriangle, TrendingUp, Package, Wallet, Receipt } from "lucide-react";
import { stocknixLogoWhite } from "@/components/ui/brand-logo";

const BARS = [38, 52, 44, 66, 58, 82, 74];
const DAYS = ["L", "M", "M", "J", "V", "S", "D"];

export function AuthHero() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.setProperty("--ry", `${-14 + x * 10}deg`);
      el.style.setProperty("--rx", `${8 - y * 8}deg`);
    };
    const onLeave = () => {
      el.style.setProperty("--ry", "-14deg");
      el.style.setProperty("--rx", "8deg");
    };
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between overflow-hidden sticky top-0 h-screen p-12 bg-[hsl(222_70%_11%)] text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_0%,hsl(229_82%_52%/0.55),transparent_70%),radial-gradient(50%_45%_at_100%_100%,hsl(199_89%_48%/0.35),transparent_70%)]" />
      <div aria-hidden="true" className="absolute inset-0 opacity-60 bg-grid-fade" style={{ backgroundImage: "linear-gradient(to right, hsl(0 0% 100% / 0.06) 1px, transparent 1px), linear-gradient(to bottom, hsl(0 0% 100% / 0.06) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      <div className="relative z-10 flex items-center justify-between">
        <Link to="/" className="group inline-flex items-center gap-2 text-white/90 transition-colors hover:text-white">
          <span className="rounded-full bg-white/10 p-2 transition-colors group-hover:bg-white/20"><ArrowLeft className="h-5 w-5" /></span>
          <span className="font-medium">Retour</span>
        </Link>
        <img src={stocknixLogoWhite} alt="Stocknix" className="h-10 w-auto object-contain" />
      </div>

      <div className="relative z-10 max-w-xl space-y-5">
        <h1 className="text-balance text-5xl font-bold leading-[1.08] tracking-[-0.03em]">
          Pilotez votre PME avec <span className="text-gradient">confiance</span>
        </h1>
        <p className="text-lg text-white/70">Stock, caisse, facturation et boutique en ligne, au même endroit.</p>
        <ul className="flex flex-wrap gap-2 pt-1">
          {["Stock", "Caisse", "Facturation", "Boutique en ligne"].map((t) => (
            <li key={t} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[13px] font-medium text-white/85">{t}</li>
          ))}
        </ul>
      </div>

      <div aria-hidden="true" className="pointer-events-none relative z-10 -mb-2 h-[340px] w-full perspective-1000">
        <div ref={sceneRef} className="absolute inset-0 preserve-3d transition-transform duration-500 ease-out-expo" style={{ transform: "rotateX(var(--rx, 8deg)) rotateY(var(--ry, -14deg))" }}>
          <div className="absolute left-[4%] top-4 w-[78%] rounded-3xl border border-white/20 bg-white/10 p-5 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.65)] backdrop-blur-xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-white/60">Ventes du jour</p>
                <p className="mt-1 text-[28px] font-semibold leading-none tracking-tight tabular">1 245 000 <span className="text-sm font-medium text-white/60">FCFA</span></p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-1 text-xs font-semibold text-emerald-300"><TrendingUp className="h-3.5 w-3.5" /> +12 %</span>
            </div>
            <svg viewBox="0 0 300 70" className="mt-4 h-[70px] w-full" fill="none">
              <defs>
                <linearGradient id="hero-line" x1="0" x2="1">
                  <stop offset="0" stopColor="hsl(199 89% 60%)" />
                  <stop offset="1" stopColor="hsl(229 90% 75%)" />
                </linearGradient>
              </defs>
              <path pathLength={1} className="draw-line animate-draw" d="M2 56 C 30 52, 44 30, 74 36 S 120 62, 150 40 S 200 8, 232 22 S 280 30, 298 10" stroke="url(#hero-line)" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <div className="mt-3 flex items-end gap-2">
              {BARS.map((h, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                  <div className="reveal-up w-full rounded-md bg-gradient-to-t from-white/25 to-white/60" style={{ height: `${h * 0.55}px`, animationDelay: `${400 + i * 70}ms` }} />
                  <span className="text-[10px] text-white/50">{DAYS[i]}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[{ icon: Package, label: "Produits", value: "248" }, { icon: Receipt, label: "Factures", value: "36" }, { icon: Wallet, label: "Encaissé", value: "92 %" }].map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-xl bg-white/10 px-2 py-2">
                  <Icon className="mx-auto h-3.5 w-3.5 text-white/60" />
                  <p className="mt-1 text-sm font-semibold tabular">{value}</p>
                  <p className="text-[10px] text-white/50">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute right-[2%] top-0" style={{ transform: "translateZ(90px)" }}>
            <div className="animate-float flex items-center gap-3 rounded-2xl border border-white/25 bg-white px-4 py-3 text-slate-900 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.55)]" style={{ animationDuration: "5s" }}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><Check className="h-4 w-4" strokeWidth={3} /></span>
              <div>
                <p className="text-[13px] font-semibold leading-tight">Paiement reçu</p>
                <p className="text-xs text-slate-500">+45 000 FCFA · Orange Money</p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0" style={{ transform: "translateZ(120px)" }}>
            <div className="animate-float flex items-center gap-3 rounded-2xl border border-white/25 bg-white px-4 py-3 text-slate-900 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.55)]" style={{ animationDuration: "6s", animationDelay: "-2s" }}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-amber-600"><AlertTriangle className="h-4 w-4" /></span>
              <div>
                <p className="text-[13px] font-semibold leading-tight">Stock bas</p>
                <p className="text-xs text-slate-500">Riz 25 kg · 4 restants</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="relative z-10 text-sm text-white/55">© {new Date().getFullYear()} Stocknix. Tous droits réservés.</p>
    </div>
  );
}

export default AuthHero;