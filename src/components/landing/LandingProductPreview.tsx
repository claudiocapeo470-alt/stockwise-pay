import { BarChart3, Bell, ChevronRight, Package, ShoppingBag, Store } from 'lucide-react';
import ProductArt from '@/components/ui/ProductArt';

/** Static product illustration: deliberately independent of tenant data. */
export default function LandingProductPreview() {
  return (
    <div className="landing-phone" role="img" aria-label="Aperçu illustré de Stocknix : ventes, produits et boutique">
      <div className="landing-phone-camera" />
      <div className="flex items-center justify-between pt-9">
        <div><p className="text-xs text-muted-foreground">Mon commerce</p><p className="mt-1 text-lg font-semibold">Bonjour, Aminata 👋</p></div>
        <Bell className="h-5 w-5 text-muted-foreground" />
      </div>
      <div className="mt-5 rounded-lg bg-primary p-4 text-primary-foreground">
        <div className="flex items-center justify-between"><span className="text-xs opacity-80">Ventes du jour</span><BarChart3 className="h-4 w-4" /></div>
        <p className="mt-2 text-[30px] font-semibold tabular-nums">125 500 <span className="text-sm font-normal">F CFA</span></p>
        <p className="mt-2 text-xs opacity-80">24 ventes enregistrées</p>
      </div>
      <div className="mt-5 flex items-center justify-between"><p className="text-sm font-semibold">Vos produits</p><ChevronRight className="h-4 w-4 text-muted-foreground" /></div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[{ name: 'Riz 5 kg', price: '3 500 F' }, { name: 'Huile 1 L', price: '1 200 F' }, { name: 'Lait', price: '800 F' }].map(product => (
          <div key={product.name} className="rounded-lg border border-border p-2 text-center">
            <ProductArt name={product.name} size={44} />
            <p className="mt-2 text-[11px] font-medium">{product.name}</p><p className="mt-1 text-[10px] text-muted-foreground">{product.price}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-lg bg-muted p-3"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-card text-primary"><ShoppingBag className="h-4 w-4" /></div><div><p className="text-xs font-semibold">Votre boutique en ligne</p><p className="mt-1 text-[10px] text-muted-foreground">Vos commandes au même endroit</p></div><ChevronRight className="ml-auto h-4 w-4" /></div>
      <div className="mt-5 flex justify-around border-t border-border pt-3 text-muted-foreground">{[Store, Package, BarChart3].map((Icon, i) => <Icon key={i} className={`h-5 w-5 ${i === 0 ? 'text-primary' : ''}`} />)}</div>
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-foreground" />
    </div>
  );
}
