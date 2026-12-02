import { RoleDashboard } from '@/components/dashboard/RoleDashboard';
import { useRoleRedirect } from '@/hooks/useRoleRedirect';
import { OnboardingChecklist } from '@/components/onboarding/OnboardingChecklist';
import { useAuth } from '@/contexts/AuthContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { MobileHomeGrid } from '@/components/layout/MobileHomeGrid';
import { useSales } from '@/hooks/useSales';
import { useCurrency } from '@/hooks/useCurrency';
import { useCompany } from '@/hooks/useCompany';
import { useCompanySettings } from '@/hooks/useCompanySettings';
import { getPerms, isDriverOnly, canPos, isFullAccess } from '@/lib/rolePermissions';

export default function Dashboard() {
  useRoleRedirect();
  const { isEmployee, memberInfo, profile } = useAuth();
  const isMobile = useIsMobile();
  const { sales } = useSales();
  const { formatCurrency } = useCurrency();
  const { company } = useCompany();
  const { settings } = useCompanySettings();
  const companyName = settings?.company_name?.trim() || company?.name?.trim() || 'Votre entreprise';

  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthlySales = (sales || []).filter(s => new Date(s.sale_date) >= monthStart);
  const monthlyCA = monthlySales.reduce((sum, s) => sum + (s.total_amount || 0), 0);

  // Mobile: caissiers et livreurs (par permission, jamais par nom de rôle) vont direct à leur espace
  const perms = getPerms(memberInfo);
  if (isMobile && isEmployee && (isDriverOnly(perms) || (canPos(perms) && !isFullAccess(perms)))) {
    return <RoleDashboard />;
  }

  // Mobile: owners get summary cards + grid
  if (isMobile && !isEmployee) {
    return (
      <div className="space-y-6 pb-6">
        <div className="flex items-center gap-3 pt-1">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-card">
            {(settings?.logo_url || company?.logo_url || profile?.avatar_url) ? (
              <img src={settings?.logo_url || company?.logo_url || profile?.avatar_url || ''} alt={companyName} className="h-full w-full object-cover" />
            ) : (
              <span className="text-sm font-semibold text-foreground">{companyName.charAt(0).toUpperCase()}</span>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Bienvenue</p>
            <h2 className="mt-0.5 truncate text-lg font-semibold text-foreground">{companyName}</h2>
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] divide-x divide-border border-y border-border py-5">
          <div className="min-w-0 pr-3">
            <p className="text-xs text-muted-foreground">Chiffre d’affaires · Mois</p>
            <p className="mt-2 break-words text-xl font-semibold leading-tight text-foreground tabular-nums">{formatCurrency(monthlyCA)}</p>
          </div>
          <div className="min-w-0 pl-4">
            <p className="text-xs text-muted-foreground">Ventes · Mois</p>
            <p className="mt-2 text-xl font-semibold leading-tight text-foreground tabular-nums">{monthlySales.length}</p>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-medium text-foreground">Votre espace</h3>
          <MobileHomeGrid />
        </div>
      </div>
    );
  }

  // Mobile employees (non-caissier/livreur) get their role dashboard
  if (isMobile && isEmployee) {
    return <RoleDashboard />;
  }

  return (
    <div className="space-y-6">
      {!isEmployee && <OnboardingChecklist />}
      <RoleDashboard />
    </div>
  );
}
