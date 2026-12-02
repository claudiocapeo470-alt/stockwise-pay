import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useCompanyModules, type ModuleKey } from '@/hooks/useCompanyModules';
import {
  BarChart3, Package, ShoppingCart, Scan, FileText,
  FileCheck, CreditCard, Store, Users, Truck,
  TrendingUp, Settings, User, ShoppingBag, ClipboardList, Star, LogOut
} from 'lucide-react';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle
} from '@/components/ui/dialog';

interface Tile {
  id: string;
  label: string;
  icon: any;
  href: string;
  permission: string | null;
  module?: ModuleKey;
  subItems?: { label: string; href: string; icon: any }[];
}

const ALL_TILES: Tile[] = [
  { id: 'dashboard', label: 'Tableau de bord', icon: BarChart3, href: '/app', permission: null },
  { id: 'stocks', label: 'Articles', icon: Package, href: '/app/stocks', permission: 'stock', module: 'stock' },
  { id: 'clients', label: 'Clients', icon: Users, href: '/app/clients', permission: 'customers' },
  { id: 'ventes', label: 'Ventes', icon: ShoppingCart, href: '/app/ventes', permission: 'sales', module: 'pos' },
  { id: 'caisse', label: 'Caisse POS', icon: Scan, href: '/app/caisse', permission: 'pos', module: 'pos' },
  { id: 'factures', label: 'Factures', icon: FileText, href: '/app/factures', permission: 'sales', module: 'stock' },
  { id: 'devis', label: 'Devis', icon: FileCheck, href: '/app/devis', permission: 'sales', module: 'stock' },
  { id: 'paiements', label: 'Paiements', icon: CreditCard, href: '/app/paiements', permission: 'sales', module: 'pos' },
  {
    id: 'boutique', label: 'Boutique', icon: Store, href: '/app/boutique/config', permission: 'boutique', module: 'boutique',
    subItems: [
      { label: 'Ma Boutique', href: '/app/boutique/config', icon: Store },
      { label: 'Produits en ligne', href: '/app/boutique/produits', icon: ShoppingBag },
      { label: 'Commandes reçues', href: '/app/boutique/commandes', icon: ClipboardList },
      { label: 'Avis clients', href: '/app/boutique/avis', icon: Star },
    ],
  },
  { id: 'commandes', label: 'Commandes', icon: ClipboardList, href: '/app/boutique/commandes', permission: 'boutique_orders', module: 'boutique' },
  { id: 'livraisons', label: 'Livraisons', icon: Truck, href: '/app/livraisons', permission: 'deliveries', module: 'stock' },
  { id: 'performance', label: 'Performance', icon: TrendingUp, href: '/app/performance', permission: 'reports' },
  { id: 'team', label: 'Mon équipe', icon: Users, href: '/app/team', permission: 'settings' },
  { id: 'settings', label: 'Paramètres', icon: Settings, href: '/app/settings', permission: null },
];

export function MobileHomeGrid() {
  const navigate = useNavigate();
  const { isEmployee, hasPermission, loading: authLoading, signOut } = useAuth();
  const { hasModule, loading: modulesLoading } = useCompanyModules();
  const [boutiqueOpen, setBoutiqueOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const isReady = !authLoading && !modulesLoading;

  const visibleTiles = ALL_TILES.filter(tile => {
    if (tile.module && !hasModule(tile.module)) return false;
    if (tile.permission && isEmployee && !hasPermission(tile.permission)) return false;
    if (tile.id === 'team' && isEmployee) return false;
    return true;
  });

  const handleTileClick = (tile: Tile) => {
    if (tile.subItems && tile.subItems.length > 0) {
      setBoutiqueOpen(true);
      return;
    }
    navigate(tile.href);
  };

  const boutiqueTile = ALL_TILES.find(t => t.id === 'boutique');

  return (
    <>
      <div
        className="grid w-full grid-cols-3 auto-rows-[96px] gap-2.5"
      >
        {!isReady
          ? Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="rounded-lg bg-muted/60 animate-pulse"
              />
            ))
          : visibleTiles.map((tile) => (
              <Button variant="ghost"
                key={tile.id}
                onClick={() => handleTileClick(tile)}
                className="flex h-full min-w-0 flex-col items-center justify-center gap-2.5 rounded-lg border border-border/70 bg-card p-2 text-foreground shadow-none transition-colors hover:border-primary/30 hover:bg-primary/5 active:bg-muted"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted/70 text-muted-foreground"
                >
                  <tile.icon
                    className="h-5 w-5"
                    strokeWidth={1.9}
                  />
                </span>
                <span className="whitespace-normal text-foreground text-[12px] font-medium text-center leading-tight line-clamp-2 break-words">
                  {tile.label}
                </span>
              </Button>
            ))}
        {isReady && (
          <Button variant="ghost"
            onClick={() => setLogoutOpen(true)}
            className="flex h-full min-w-0 flex-col items-center justify-center gap-2.5 rounded-lg border border-border/70 bg-card p-2 text-foreground shadow-none transition-colors hover:border-primary/30 hover:bg-primary/5 active:bg-muted"
          >
            <span className="rounded-lg flex items-center justify-center shrink-0 h-9 w-9 bg-destructive/5">
              <LogOut className="h-5 w-5 text-destructive" strokeWidth={1.9} />
            </span>
            <span className="text-muted-foreground text-[12px] font-medium text-center leading-tight">
              Déconnexion
            </span>
          </Button>
        )}
      </div>

      <AlertDialog open={logoutOpen} onOpenChange={setLogoutOpen}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Se déconnecter ?</AlertDialogTitle>
            <AlertDialogDescription>
              Enregistrez vos données en cours avant de quitter votre session.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={() => signOut()} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Se déconnecter
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>


      <Dialog open={boutiqueOpen} onOpenChange={setBoutiqueOpen}>
        <DialogContent className="max-w-[90vw] sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Store className="h-5 w-5 text-primary" />
              Boutique en ligne
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3 pt-2">
            {boutiqueTile?.subItems?.map((item) => (
              <Button variant="ghost"
                key={item.href}
                onClick={() => { navigate(item.href); setBoutiqueOpen(false); }}
                className="flex h-auto min-h-24 flex-col items-center gap-2 rounded-lg border border-border bg-card p-4 hover:bg-muted"
              >
                <item.icon className="h-6 w-6 text-primary" />
                <span className="whitespace-normal text-xs font-medium text-center text-foreground">{item.label}</span>
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}