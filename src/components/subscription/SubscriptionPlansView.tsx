import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Check,
  Crown,
  Headphones,
  Loader2,
  LockKeyhole,
  Rocket,
  ShieldCheck,
  Store,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { useSubscriptionPricing } from '@/hooks/useSubscriptionPricing';
import type { PaiementProPlan } from '@/hooks/usePaiementPro';

type Benefit = { icon: LucideIcon; title: string; desc: string };
type PlanDefinition = {
  id: PaiementProPlan;
  name: string;
  tagline: string;
  icon: LucideIcon;
  benefits: Benefit[];
  recommended?: boolean;
};

export const PLAN_DEFS: PlanDefinition[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Pour démarrer sereinement',
    icon: Store,
    benefits: [
      { icon: Boxes, title: 'Stock & Caisse', desc: "Jusqu'à 200 produits, caisse POS simple." },
      { icon: Users, title: '2 membres', desc: 'Partagez le travail avec un collaborateur.' },
      { icon: Headphones, title: 'Support email', desc: 'Une réponse sous 24 h ouvrées.' },
    ],
  },
  {
    id: 'business',
    name: 'Business',
    tagline: 'Pour les PME en croissance',
    icon: Rocket,
    recommended: true,
    benefits: [
      { icon: Boxes, title: 'Produits illimités', desc: 'Stock, factures et devis sans limite.' },
      { icon: Users, title: "10 membres d'équipe", desc: 'Rôles, permissions et suivi individuel.' },
      { icon: Zap, title: 'Support prioritaire', desc: 'Email + WhatsApp, réponse rapide.' },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'Pour le multi-magasins',
    icon: Crown,
    benefits: [
      { icon: BarChart3, title: 'Analytics avancés', desc: 'Prévisions et rapports multi-magasins.' },
      { icon: Users, title: 'Équipe illimitée', desc: "Jusqu'à 3 boutiques en ligne." },
      { icon: ShieldCheck, title: 'Support 24 h/7 j', desc: 'Gestionnaire dédié, SLA 99,9 %.' },
    ],
  },
];

interface Props {
  onSubscribe: (plan: PaiementProPlan, amount: number) => void;
  loadingPlan?: PaiementProPlan | null;
  ctaLabel?: string;
  note?: string;
}

const formatPrice = (value: number) => new Intl.NumberFormat('fr-FR').format(value);

export function SubscriptionPlansView({ onSubscribe, loadingPlan = null, ctaLabel = 'Commencer', note }: Props) {
  const { prices, isLoading } = useSubscriptionPricing();
  const [selected, setSelected] = useState<PaiementProPlan>('business');
  const plan = PLAN_DEFS.find(p => p.id === selected) ?? PLAN_DEFS[0];
  const amount = prices?.[selected] ?? 0;
  const disabled = loadingPlan !== null || isLoading;
  const subscribeToPlan = (id: PaiementProPlan) => {
    if (disabled) return;
    setSelected(id);
    onSubscribe(id, prices?.[id] ?? 0);
  };
  if (!plan) return null;
  const SelectedIcon = plan.icon;

  return (
    <div className="flex flex-col gap-5 pb-1 sm:gap-6">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Des offres simples et transparentes</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Une formule pour chaque ambition
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Comparez les avantages et choisissez les outils qui accompagneront votre croissance.
        </p>
      </div>

      {note && (
        <p className="rounded-xl border border-primary/15 bg-primary/5 px-4 py-3 text-sm text-primary">{note}</p>
      )}

      {/* Sélecteur compact sur mobile */}
      <div className="grid grid-cols-3 gap-2 md:hidden">
        {PLAN_DEFS.map(item => {
          const active = item.id === selected;
          const price = prices?.[item.id] ?? 0;
          return (
            <Button
              key={item.id}
              type="button"
              variant="outline"
              aria-pressed={active}
              disabled={disabled}
              onClick={() => setSelected(item.id)}
              className={`relative h-auto flex-col gap-0 whitespace-normal rounded-xl border px-2 py-3 text-center transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/15 ${
                active
                  ? 'border-primary bg-primary text-primary-foreground shadow-brand'
                  : 'border-border bg-card text-foreground shadow-xs'
              }`}
            >
              {active && <Check className="absolute right-1.5 top-1.5 h-3 w-3" />}
              <p className="pr-1 text-sm font-semibold">{item.name}</p>
              <p className={`mt-1 text-[11px] ${active ? 'text-primary-foreground/75' : 'text-muted-foreground'}`}>
                {isLoading ? '…' : `${formatPrice(price)} XOF`}
              </p>
            </Button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-primary/20 bg-card p-5 shadow-soft md:hidden">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <SelectedIcon className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              {plan.recommended && (
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">Populaire</span>
              )}
            </div>
            <p className="text-xs text-muted-foreground">{plan.tagline}</p>
          </div>
        </div>
        <p className="mt-5 text-3xl font-semibold tracking-tight tabular-nums">
          {isLoading ? '…' : formatPrice(amount)} <span className="text-sm font-medium">XOF</span>
          <span className="ml-1 text-xs font-normal text-muted-foreground">/ mois</span>
        </p>
        <div className="mt-5 space-y-4 border-t border-border pt-5">
          {plan.benefits.map(benefit => (
            <div key={benefit.title} className="flex items-start gap-3">
              <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                <Check className="h-3 w-3" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-sm font-semibold">{benefit.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{benefit.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <Button
          className="mt-6 h-12 w-full gap-2 whitespace-normal rounded-xl"
          disabled={disabled}
          loading={loadingPlan === selected}
          onClick={() => subscribeToPlan(selected)}
        >
          {ctaLabel} {plan.name}
          {loadingPlan !== selected && <ArrowRight className="h-4 w-4" />}
        </Button>
      </div>

      {/* Comparaison complète sur tablette et ordinateur */}
      <div className="hidden gap-4 md:grid md:grid-cols-3">
        {PLAN_DEFS.map(item => {
          const active = item.id === selected;
          const price = prices?.[item.id] ?? 0;
          const PlanIcon = item.icon;
          return (
            <div
              key={item.id}
              className={`group relative flex flex-col rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/15 lg:p-6 ${
                active
                  ? 'border-primary bg-card shadow-medium ring-1 ring-primary'
                  : 'border-border bg-card shadow-xs hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-soft'
              }`}
            >
              {item.recommended && (
                <span className="absolute right-4 top-4 rounded-full bg-primary px-2.5 py-1 text-[10px] font-semibold text-primary-foreground">
                  Recommandé
                </span>
              )}
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${active ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'}`}>
                <PlanIcon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{item.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{item.tagline}</p>
              <p className="mt-5 text-2xl font-semibold tracking-tight tabular-nums lg:text-3xl">
                {isLoading ? '…' : formatPrice(price)} <span className="text-sm font-medium">XOF</span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">par mois</p>
              <div className="mt-5 flex-1 space-y-4 border-t border-border pt-5">
                {item.benefits.map(benefit => (
                  <div key={benefit.title} className="flex items-start gap-2.5">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{benefit.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant={active ? 'default' : 'secondary'}
                className="mt-6 h-auto min-h-11 w-full justify-between whitespace-normal rounded-lg px-3 py-2.5 text-left text-sm font-medium"
                disabled={disabled}
                loading={loadingPlan === item.id}
                onClick={() => subscribeToPlan(item.id)}
              >
                {ctaLabel} {item.name}
                {loadingPlan !== item.id && <ArrowRight className="h-4 w-4" />}
              </Button>
            </div>
          );
        })}
      </div>

      <div className="mt-auto rounded-2xl border border-border bg-card p-4 shadow-soft sm:p-5">
        <Button
          size="lg"
          className="h-12 w-full gap-2 rounded-xl font-semibold"
          disabled={disabled}
          onClick={() => subscribeToPlan(selected)}
        >
          {loadingPlan === selected ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              {ctaLabel} {plan.name}
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
        <div className="mt-3 flex items-start justify-center gap-2 text-center text-xs leading-relaxed text-muted-foreground">
          <LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <p>Paiement sécurisé par Mobile Money ou carte bancaire. Sans engagement.</p>
        </div>
      </div>
    </div>
  );
}
