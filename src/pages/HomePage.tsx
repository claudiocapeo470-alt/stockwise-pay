import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, BarChart3, Check, Cloud, Coffee, FileText, Menu, Moon, Package, Pill, Scissors, ShieldCheck, ShoppingCart, Smartphone, Store, Sun, Warehouse, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BrandLogo } from '@/components/ui/brand-logo';
import ProductArt from '@/components/ui/ProductArt';
import LandingProductPreview from '@/components/landing/LandingProductPreview';
import teamImage from '@/assets/team-working-inventory.jpg';

const links = [{ label: 'Fonctionnalités', to: '/fonctionnalites' }, { label: 'Tarifs', to: '/tarifs' }, { label: 'FAQ', to: '/faq' }];
const features = [
  { icon: Package, title: 'Des stocks toujours à jour.', text: 'Suivez vos produits, scannez les codes-barres et recevez vos alertes de stock bas.', label: 'Gestion de stock', tone: 'inventory' },
  { icon: ShoppingCart, title: 'Vendez. Encaissez. C’est fait.', text: 'Enregistrez vos ventes, choisissez le mode de paiement et imprimez vos tickets.', label: 'Caisse & ventes', tone: 'sales' },
  { icon: FileText, title: 'Des documents qui font pro.', text: 'Préparez vos factures et devis, téléchargez-les en PDF et suivez les paiements.', label: 'Factures & devis', tone: 'invoice' },
  { icon: Store, title: 'Votre boutique, sans frontières.', text: 'Présentez vos produits en ligne et gérez vos commandes et livraisons au même endroit.', label: 'Boutique en ligne', tone: 'store' },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.classList.contains('dark') ? 'light' : 'dark';
    root.classList.remove('light', 'dark');
    root.classList.add(next);
    localStorage.setItem('theme', next);
  };

  return (
    <div className="stocknix-home min-h-screen bg-background text-foreground">
      <section className="landing-hero">
        <header className="relative z-30 mx-auto max-w-[1280px] px-5 md:px-12 lg:px-16">
          <div className="flex h-20 items-center justify-between gap-4 border-b border-landing-line">
            <Link to="/" aria-label="Accueil Stocknix"><BrandLogo variant="white" className="h-9 w-auto" /></Link>
            <nav aria-label="Navigation principale" className="hidden items-center gap-2 lg:flex">{links.map(link => <Button asChild variant="ghost" key={link.to} className="rounded-full bg-landing-line px-5 text-landing-on hover:bg-landing-line hover:text-landing-on"><Link to={link.to}>{link.label}</Link></Button>)}</nav>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={toggleTheme} className="text-landing-on hover:bg-landing-line hover:text-landing-on" aria-label="Changer le thème"><Moon className="dark:hidden" /><Sun className="hidden dark:block" /></Button>
              <Button asChild variant="ghost" className="hidden text-landing-on hover:bg-landing-line hover:text-landing-on lg:inline-flex"><Link to="/auth">Connexion</Link></Button>
              <Button asChild className="hidden rounded-full bg-landing-on text-landing-ink shadow-none hover:bg-landing-on/90 sm:inline-flex"><Link to="/auth">Commencer <ArrowRight /></Link></Button>
              <Button variant="ghost" size="icon" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} aria-controls="landing-mobile-menu" onClick={() => setMenuOpen(!menuOpen)} className="text-landing-on hover:bg-landing-line hover:text-landing-on lg:hidden">{menuOpen ? <X /> : <Menu />}</Button>
            </div>
          </div>
          {menuOpen && <nav id="landing-mobile-menu" aria-label="Navigation mobile" className="absolute left-5 right-5 top-[88px] rounded-lg border border-border bg-card p-3 text-card-foreground shadow-large lg:hidden">{[...links, { label: 'Connexion', to: '/auth' }].map(link => <Button asChild variant="ghost" key={link.to} className="flex w-full justify-start"><Link to={link.to} onClick={() => setMenuOpen(false)}>{link.label}</Link></Button>)}</nav>}
        </header>
        <main className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-12 lg:px-16">
          <div className="landing-hero-heading">
            <p className="mb-4 flex items-center gap-2 text-xs font-medium uppercase"><span className="h-1.5 w-1.5 rounded-full bg-landing-mint" />Votre commerce. Un seul espace.</p>
            <h1 className="landing-brand-title">Stocknix<span className="text-landing-mint">.</span></h1>
            <div className="mt-3 flex flex-col justify-between gap-5 md:flex-row md:items-start">
              <p className="max-w-[300px] text-sm leading-relaxed text-landing-on/80">Stocks, ventes, factures et boutique en ligne : tout votre commerce, simplement.</p>
              <p className="landing-hero-tagline">Gérez mieux.<br /><span className="text-landing-mint">Vendez plus.</span></p>
            </div>
          </div>
          <div className="landing-hero-bottom">
            <div className="landing-hero-note"><p className="text-base font-medium">Pensé pour votre quotidien.</p><p className="mt-3 text-sm leading-relaxed text-landing-on/80">En boutique ou en déplacement, gardez votre activité à portée de main.</p><div className="mt-5 flex gap-3 text-landing-on/80"><Smartphone className="h-5 w-5" /><span className="text-xs">Mobile · Tablette · Ordinateur</span></div></div>
            <div className="landing-phone-wrap"><LandingProductPreview /><span className="landing-phone-sticker"><Check className="h-4 w-4" />Tout est à jour</span></div>
            <div className="landing-hero-action"><p className="mb-5 text-sm leading-relaxed text-landing-on/80">Moins de tâches répétitives.<br />Plus de temps pour vos clients.</p><Button asChild size="lg" className="w-full rounded-full bg-landing-on text-landing-ink shadow-none hover:bg-landing-on/90"><Link to="/auth">Démarrer gratuitement <ArrowRight /></Link></Button><Button asChild variant="ghost" className="mt-2 w-full text-landing-on hover:bg-landing-line hover:text-landing-on"><Link to="/fonctionnalites">Découvrir Stocknix <ArrowRight /></Link></Button></div>
          </div>
        </main>
        <a href="#commerces" aria-label="Découvrir la suite" className="landing-scroll"><ArrowDown className="h-4 w-4" /></a>
      </section>

      <section id="commerces" className="scroll-mt-6 border-b border-border py-9">
        <div className="landing-container"><p className="mb-6 text-center text-sm text-muted-foreground">Pensé pour tous les commerces</p><div className="grid grid-cols-3 gap-x-3 gap-y-6 lg:grid-cols-6">{[{ icon: Store, label: 'Boutiques' }, { icon: ShoppingCart, label: 'Supermarchés' }, { icon: Pill, label: 'Pharmacies' }, { icon: Warehouse, label: 'Dépôts' }, { icon: Coffee, label: 'Restaurants' }, { icon: Scissors, label: 'Salons' }].map(({ icon: Icon, label }) => <div key={label} className="flex flex-col items-center justify-center gap-2 sm:flex-row"><Icon className="h-5 w-5 text-muted-foreground" /><span className="text-xs font-medium sm:text-sm">{label}</span></div>)}</div></div>
      </section>

      <section className="landing-container py-16 sm:py-20" id="fonctionnalites">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="landing-eyebrow">L’essentiel, bien réuni</p><h2 className="landing-section-title">Un commerce qui tourne.<br />L’esprit plus léger.</h2></div><Button asChild variant="outline" className="w-fit rounded-full"><Link to="/fonctionnalites">Toutes les fonctionnalités <ArrowRight /></Link></Button></div>
        <div className="grid gap-5 md:grid-cols-2">{features.map(({ icon: Icon, title, text, label, tone }, index) => <article key={label} className={`landing-feature landing-feature-${tone}`}><div className="flex items-center justify-between"><span className="text-xs font-medium">{label}</span><Icon className="h-5 w-5" /></div><h3 className="mt-7 text-[24px] font-semibold leading-tight">{title}</h3><p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{text}</p><div className="landing-feature-visual" aria-hidden="true">{index === 0 || index === 3 ? <div className="flex items-end justify-center gap-5">{['Riz', 'Huile', 'Lait'].map(name => <div key={name} className="text-center"><ProductArt name={name} size={72} /><p className="mt-2 text-xs font-medium">{name}</p></div>)}</div> : index === 1 ? <div className="flex items-center gap-4 rounded-lg bg-card p-5 shadow-soft"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success"><Check className="h-6 w-6" /></div><div><p className="text-xs text-muted-foreground">Vente enregistrée</p><p className="mt-1 text-[24px] font-semibold">25 500 F CFA</p></div></div> : <div className="w-full max-w-[280px] rounded-lg bg-card p-5 shadow-soft"><div className="flex justify-between text-sm font-semibold"><span>FACTURE</span><FileText className="h-4 w-4 text-primary" /></div><div className="my-4 h-px bg-border" /><div className="flex justify-between text-xs"><span>Total TTC</span><span className="font-semibold">25 500 F CFA</span></div><span className="mt-3 inline-flex rounded-full bg-success/10 px-2 py-1 text-[10px] font-medium text-success">Payée</span></div>}</div></article>)}</div>
      </section>

      <section className="border-y border-border bg-muted/40 py-16 sm:py-20"><div className="landing-container grid items-center gap-10 lg:grid-cols-2"><div><p className="landing-eyebrow">Une vue claire sur votre activité</p><h2 className="landing-section-title">Les bonnes décisions<br />commencent ici.</h2><p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">Retrouvez vos ventes, vos stocks et vos performances au même endroit. Votre équipe reste connectée, où qu’elle travaille.</p><div className="mt-7 space-y-5">{[{ icon: BarChart3, title: 'Vos performances en un coup d’œil', text: 'Rapports de ventes et évolution de votre activité.' }, { icon: Cloud, title: 'Votre équipe, synchronisée', text: 'Vos données accessibles sur tous vos appareils.' }, { icon: ShieldCheck, title: 'Des accès adaptés à chacun', text: 'Gardez le contrôle des accès de votre équipe.' }].map(({ icon: Icon, title, text }) => <div key={title} className="flex gap-3"><Icon className="mt-1 h-5 w-5 shrink-0 text-primary" /><div><h3 className="text-sm font-semibold">{title}</h3><p className="mt-1 text-sm text-muted-foreground">{text}</p></div></div>)}</div></div><div className="relative"><img src={teamImage} alt="Une équipe organise les produits et l’inventaire de son commerce" loading="lazy" className="aspect-[5/4] w-full rounded-lg object-cover" /></div></div></section>

      <section className="landing-container py-16 sm:py-20"><div className="text-center"><p className="landing-eyebrow">Simple dès le premier jour</p><h2 className="landing-section-title">Votre prochain chapitre<br />commence maintenant.</h2></div><div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{[{ title: 'Ajoutez vos produits', text: 'Créez votre catalogue et renseignez vos prix et quantités.' }, { title: 'Vendez & encaissez', text: 'Enregistrez vos ventes depuis la caisse.' }, { title: 'Facturez vos clients', text: 'Préparez vos factures et devis professionnels.' }, { title: 'Suivez votre activité', text: 'Retrouvez vos statistiques et vos rapports.' }].map((step, index) => <div key={step.title} className="border-t border-border pt-5"><span className="text-[32px] font-medium text-primary">0{index + 1}</span><h3 className="mt-4 text-base font-semibold">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p></div>)}</div></section>

      <section className="landing-final py-14 sm:py-20"><div className="landing-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="mb-3 text-sm text-landing-on/80">Du temps pour ce qui compte.</p><h2 className="landing-section-title text-landing-on">Place à votre commerce.</h2></div><div className="flex flex-col gap-3"><Button asChild size="lg" className="rounded-full bg-landing-on text-landing-ink shadow-none hover:bg-landing-on/90"><Link to="/auth">Démarrer avec Stocknix <ArrowRight /></Link></Button><Button asChild variant="ghost" className="text-landing-on hover:bg-landing-line hover:text-landing-on"><Link to="/tarifs">Voir les tarifs <ArrowRight /></Link></Button></div></div></section>
      <footer className="landing-container py-10"><div className="flex flex-col justify-between gap-8 sm:flex-row"><div><BrandLogo className="h-8 w-auto" /><p className="mt-4 max-w-xs text-sm text-muted-foreground">La gestion commerciale, simplement.<br />Conçu pour les entrepreneurs africains.</p></div><nav aria-label="Liens de bas de page" className="flex flex-wrap items-start gap-x-6 gap-y-4 text-sm">{[...links, { label: 'Mentions légales', to: '/legal' }].map(link => <Link key={link.to} to={link.to} className="hover:text-primary">{link.label}</Link>)}</nav></div><div className="mt-8 flex flex-col justify-between gap-3 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row"><p>© {new Date().getFullYear()} Stocknix par DESCHNIX. Tous droits réservés.</p><p>Fait en Côte d’Ivoire 🇨🇮</p></div></footer>
    </div>
  );
}
