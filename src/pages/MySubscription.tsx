import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  CreditCard,
  Crown,
  Layers,
  Loader2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useCompanyModules, MODULE_CONFIGS, ModuleKey } from '@/hooks/useCompanyModules';
import { useSubscription } from '@/hooks/useSubscription';
import { usePaiementPro, type PaiementProPlan } from '@/hooks/usePaiementPro';
import { PLAN_DEFS, SubscriptionPlansView } from '@/components/subscription/SubscriptionPlansView';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const PLAN_LABELS: Record<string, string> = {
  trial: 'Essai gratuit',
  starter: 'Starter',
  business: 'Business',
  pro: 'Pro',
};

export default function MySubscription() {
  const { status, isLoading, refetch: refetchSub } = useSubscription();
  const { initPayment, loadingPlan } = usePaiementPro();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const { selectedModules, saveModules } = useCompanyModules();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<ModuleKey[]>(selectedModules);
  const [saving, setSaving] = useState(false);

  useEffect(() => { setDraft(selectedModules); }, [selectedModules]);

  useEffect(() => {
    if (searchParams.get('ref')) {
      const t = setTimeout(() => {
        refetchSub();
        searchParams.delete('ref');
        setSearchParams(searchParams, { replace: true });
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [searchParams, setSearchParams, refetchSub]);

  const toggleDraft = (key: ModuleKey) =>
    setDraft(prev => (prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]));

  const handleSave = async () => {
    if (draft.length === 0) { toast.error('Choisissez au moins un module'); return; }
    setSaving(true);
    try {
      await saveModules(draft);
      toast.success('Abonnement mis à jour');
      setEditing(false);
    } catch (e: any) {
      toast.error('Erreur', { description: e.message });
    } finally {
      setSaving(false);
    }
  };

  const isPaidActive = status.isActive && !status.isTrial;
  const planLabel = PLAN_LABELS[status.planName ?? ''] ?? 'Premium';
  const currentPlan = PLAN_DEFS.find(plan => plan.id === status.planName);
  const endDate = status.subscriptionEnd?.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  if (isLoading) {
    return (
      <div className="mx-auto flex min-h-[320px] w-full max-w-6xl items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary/70" aria-label="Chargement de votre abonnement" />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 pb-4 sm:space-y-6">
      <section className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
        <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-accent/70 blur-3xl" />

        <div className="relative p-5 sm:p-7 lg:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-brand sm:h-14 sm:w-14">
                {isPaidActive ? <Crown className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
              </div>
              <div className="space-y-2">
                <Badge
                  variant="secondary"
                  className={`w-fit rounded-full border px-3 py-1 font-medium ${
                    status.isExpired
                      ? 'border-destructive/20 bg-destructive/10 text-destructive'
                      : status.isTrial
                        ? 'border-primary/15 bg-primary/10 text-primary'
                        : 'border-success/20 bg-success/10 text-success'
                  }`}
                >
                  {isPaidActive ? 'Abonnement actif' : status.isTrial ? 'Essai en cours' : 'Essai terminé'}
                </Badge>
                <h2 className="max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
                  {isPaidActive
                    ? `Votre formule ${planLabel} est active`
                    : status.isTrial
                      ? 'Tout Stocknix, à découvrir librement'
                      : 'Choisissez la formule qui vous convient'}
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {isPaidActive
                    ? 'Votre espace est prêt. Gérez vos ventes, votre stock et votre équipe sans interruption.'
                    : status.isTrial
                      ? 'Explorez toutes les fonctionnalités pendant votre essai, puis choisissez votre formule quand vous êtes prêt.'
                      : 'Retrouvez vos outils de gestion en choisissant une formule adaptée à votre activité.'}
                </p>
              </div>
            </div>

            <Button variant="outline" className="w-full shrink-0 gap-2 rounded-xl md:w-auto" onClick={() => setEditing(true)}>
              <Layers className="h-4 w-4" />
              Gérer mes modules
            </Button>
          </div>

          <div className="mt-6 grid gap-3 border-t border-border pt-5 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                {status.isTrial ? <Clock3 className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{status.isTrial ? 'Temps restant' : 'Formule'}</p>
                <p className="text-sm font-semibold">
                  {status.isTrial ? `${status.trialDaysLeft} jour${status.trialDaysLeft > 1 ? 's' : ''}` : planLabel}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CalendarDays className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{status.isTrial ? "Fin de l’essai" : 'Prochaine échéance'}</p>
                <p className="text-sm font-semibold">{endDate ?? 'Aucune échéance'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Engagement</p>
                <p className="text-sm font-semibold">Aucun, annulez à tout moment</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {isPaidActive ? (
        <section className="grid gap-5 lg:grid-cols-[1fr_320px]">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-7">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Inclus dans votre formule</p>
              <h3 className="mt-2 text-xl font-semibold">Tout ce qu’il faut pour avancer</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {(currentPlan?.benefits ?? []).map(benefit => (
                <div key={benefit.title} className="rounded-xl bg-muted/50 p-4">
                  <benefit.icon className="h-5 w-5 text-primary" />
                  <p className="mt-3 text-sm font-semibold">{benefit.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-primary p-6 text-primary-foreground shadow-brand sm:p-7">
            <div>
              <CreditCard className="h-6 w-6" />
              <h3 className="mt-5 text-xl font-semibold">Votre espace vous attend</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
                Reprenez votre activité là où vous l’avez laissée.
              </p>
            </div>
            <Button
              variant="secondary"
              className="mt-6 w-full gap-2 rounded-xl"
              onClick={() => navigate('/app')}
            >
              Ouvrir le tableau de bord
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </section>
      ) : (
        <SubscriptionPlansView
          loadingPlan={loadingPlan}
          ctaLabel={status.isExpired ? 'Réactiver' : "Choisir"}
          onSubscribe={(plan: PaiementProPlan, amount) =>
            initPayment({ plan, amount, billing_cycle: 'monthly' })
          }
        />
      )}

      <Dialog open={editing} onOpenChange={setEditing}>
        <DialogContent className="max-w-md rounded-2xl p-5 sm:p-6">
          <DialogHeader className="space-y-2 text-left">
            <DialogTitle>Personnalisez vos modules</DialogTitle>
            <DialogDescription>
              Affichez uniquement les outils utiles à votre quotidien.
            </DialogDescription>
          </DialogHeader>
          <div className="grid max-h-[50vh] grid-cols-2 gap-2 overflow-y-auto py-1 sm:grid-cols-3">
            {MODULE_CONFIGS.map(mod => {
              const isSelected = draft.includes(mod.key);
              return (
                <button
                  key={mod.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => toggleDraft(mod.key)}
                  className={`relative min-h-24 rounded-xl border p-3 text-left transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/15 ${
                    isSelected
                      ? 'border-primary bg-primary/10'
                      : 'border-border bg-card hover:border-primary/30 hover:bg-muted/50'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                      <Check className="h-3 w-3 text-primary-foreground" />
                    </div>
                  )}
                  <span className="text-2xl" aria-hidden="true">{mod.icon}</span>
                  <p className="mt-2 pr-3 text-xs font-semibold leading-snug">{mod.label}</p>
                </button>
              );
            })}
          </div>
          <Button onClick={handleSave} disabled={saving} className="h-11 w-full rounded-xl">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Enregistrer mes modules'}
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
