import { lazy } from 'react';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from './lib/queryClient';
import { BrowserRouter, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AppLayout } from './components/layout/AppLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { AdminGuard } from './components/auth/AdminGuard';
import { ModuleGuard } from './components/auth/ModuleGuard';
import { SubscriptionGuard } from './components/auth/SubscriptionGuard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ScrollToTop } from './components/ScrollToTop';
import { SWUpdater } from './components/SWUpdater';
import { PWARedirect } from './components/auth/PWARedirect';
import { CeoGuard } from './components/auth/CeoGuard';
import { CeoLayout } from './components/layout/CeoLayout';
import { AnimatedRoutes } from './components/layout/PageTransition';

const DesignTest = lazy(() => import('./pages/DesignTest'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Stocks = lazy(() => import('./pages/Stocks'));
const Ventes = lazy(() => import('./pages/Ventes'));
const Facturation = lazy(() => import('./pages/Facturation'));
const Factures = lazy(() => import('./pages/Factures'));
const Devis = lazy(() => import('./pages/Devis'));
const Paiements = lazy(() => import('./pages/Paiements'));
const Performance = lazy(() => import('./pages/Performance'));
const Rapports = lazy(() => import('./pages/Rapports'));
const RapportEmployes = lazy(() => import('./pages/RapportEmployes'));
const Profile = lazy(() => import('./pages/Profile'));
const Settings = lazy(() => import('./pages/Settings'));
const Notifications = lazy(() => import('./pages/Notifications'));
const AuthSimple = lazy(() => import('./pages/AuthSimple'));
const AuthConfirm = lazy(() => import('./pages/AuthConfirm'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const InvoiceEditor = lazy(() => import('./pages/InvoiceEditor'));
const InvoicePreview = lazy(() => import('./pages/InvoicePreview'));
const Caisse = lazy(() => import('./pages/Caisse'));
const TeamManagement = lazy(() => import('./pages/TeamManagement'));
const Livraisons = lazy(() => import('./pages/Livraisons'));
const LivreurDashboard = lazy(() => import('./pages/LivreurDashboard'));
const ModuleSelection = lazy(() => import('./pages/ModuleSelection'));
const MySubscription = lazy(() => import('./pages/MySubscription'));
const SubscriptionCallback = lazy(() => import('./pages/SubscriptionCallback'));
const StoreConfig = lazy(() => import('./pages/store/StoreConfig'));
const StoreProducts = lazy(() => import('./pages/store/StoreProducts'));
const StoreOrders = lazy(() => import('./pages/store/StoreOrders'));
const StoreReviews = lazy(() => import('./pages/store/StoreReviews'));
const PublicStore = lazy(() => import('./pages/store/PublicStore'));
const Checkout = lazy(() => import('./pages/store/Checkout'));
const OrderTracking = lazy(() => import('./pages/store/OrderTracking'));
const Clients = lazy(() => import('./pages/Clients'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const AdminSubscriptions = lazy(() => import('./pages/admin/AdminSubscriptions'));
const AdminStocks = lazy(() => import('./pages/admin/AdminStocks'));
const AdminNotifications = lazy(() => import('./pages/admin/AdminNotifications'));
const AdminPerformance = lazy(() => import('./pages/admin/AdminPerformance'));
const HomePage = lazy(() => import('./pages/HomePage'));
const MentionsLegales = lazy(() => import('./pages/MentionsLegales'));
const Tarifs = lazy(() => import('./pages/Tarifs'));
const Fonctionnalites = lazy(() => import('./pages/Fonctionnalites'));
const FAQ = lazy(() => import('./pages/FAQ'));
const NotFound = lazy(() => import('./pages/NotFound'));
const CeoLogin = lazy(() => import('./pages/CeoLogin'));
const CeoDashboard = lazy(() => import('./pages/ceo/CeoDashboard'));
const CeoUsers = lazy(() => import('./pages/ceo/CeoUsers'));
const CeoSubscriptions = lazy(() => import('./pages/ceo/CeoSubscriptions'));
const CeoLanding = lazy(() => import('./pages/ceo/CeoLanding'));
const CeoAnalytics = lazy(() => import('./pages/ceo/CeoAnalytics'));
const CeoNotifications = lazy(() => import('./pages/ceo/CeoNotifications'));
const CeoSettings = lazy(() => import('./pages/ceo/CeoSettings'));
const CeoAppearance = lazy(() => import('./pages/ceo/CeoAppearance'));

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Sonner />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ScrollToTop />
          <SWUpdater />
          <AuthProvider>
            <AnimatedRoutes topLevel>
              <Route path="/" element={<PWARedirect />} />
              <Route path="/design-test" element={<DesignTest />} />
              <Route path="/tarifs" element={<Tarifs />} />
              <Route path="/fonctionnalites" element={<Fonctionnalites />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/legal" element={<MentionsLegales />} />
              <Route path="/mentions-legales" element={<MentionsLegales />} />
              <Route path="/boutique/:slug" element={<PublicStore />} />
              <Route path="/boutique/:slug/produit/:productId" element={<PublicStore />} />
              <Route path="/boutique/:slug/checkout" element={<Checkout />} />
              <Route path="/boutique/:slug/commande/:orderId" element={<OrderTracking />} />
              <Route path="/auth" element={<AuthSimple />} />
              <Route path="/auth/confirm" element={<AuthConfirm />} />
              <Route path="/auth/reset-password" element={<ResetPassword />} />
              <Route path="/onboarding" element={<ProtectedRoute><ModuleSelection /></ProtectedRoute>} />
              <Route path="/admin/*" element={
                <AdminGuard>
                  <AdminLayout>
                    <AnimatedRoutes>
                      <Route path="/" element={<AdminDashboard />} />
                      <Route path="/users" element={<AdminUsers />} />
                      <Route path="/subscriptions" element={<AdminSubscriptions />} />
                      <Route path="/stocks" element={<AdminStocks />} />
                      <Route path="/notifications" element={<AdminNotifications />} />
                      <Route path="/performance" element={<AdminPerformance />} />
                      <Route path="*" element={<NotFound />} />
                    </AnimatedRoutes>
                  </AdminLayout>
                </AdminGuard>
              } />
              <Route path="/app/subscription-callback" element={<ProtectedRoute><SubscriptionCallback /></ProtectedRoute>} />
              <Route path="/app/caisse" element={
                <ProtectedRoute><ModuleGuard><SubscriptionGuard><Caisse /></SubscriptionGuard></ModuleGuard></ProtectedRoute>
              } />
              <Route path="/app/livreur" element={<ProtectedRoute><SubscriptionGuard><LivreurDashboard /></SubscriptionGuard></ProtectedRoute>} />
              <Route path="/app/*" element={
                <ProtectedRoute>
                  <ModuleGuard>
                    <SubscriptionGuard>
                      <AppLayout>
                        <AnimatedRoutes>
                          <Route path="/" element={<Dashboard />} />
                          <Route path="/stocks" element={<Stocks />} />
                          <Route path="/ventes" element={<Ventes />} />
                          <Route path="/facturation" element={<Facturation />} />
                          <Route path="/factures" element={<Factures />} />
                          <Route path="/factures/new" element={<InvoiceEditor documentType="facture" />} />
                          <Route path="/factures/:id" element={<InvoiceEditor documentType="facture" />} />
                          <Route path="/factures/:id/preview" element={<InvoicePreview documentType="facture" />} />
                          <Route path="/devis" element={<Devis />} />
                          <Route path="/devis/new" element={<InvoiceEditor documentType="devis" />} />
                          <Route path="/devis/:id" element={<InvoiceEditor documentType="devis" />} />
                          <Route path="/devis/:id/preview" element={<InvoicePreview documentType="devis" />} />
                          <Route path="/paiements" element={<Paiements />} />
                          <Route path="/performance" element={<Performance />} />
                          <Route path="/rapports" element={<Rapports />} />
                          <Route path="/rapport-employes" element={<RapportEmployes />} />
                          <Route path="/profile" element={<Profile />} />
                          <Route path="/settings" element={<Settings />} />
                          <Route path="/notifications" element={<Notifications />} />
                          <Route path="/team" element={<TeamManagement />} />
                          <Route path="/livraisons" element={<Livraisons />} />
                          <Route path="/clients" element={<Clients />} />
                          <Route path="/boutique/config" element={<StoreConfig />} />
                          <Route path="/boutique/produits" element={<StoreProducts />} />
                          <Route path="/boutique/commandes" element={<StoreOrders />} />
                          <Route path="/boutique/avis" element={<StoreReviews />} />
                          <Route path="/subscription" element={<MySubscription />} />
                          <Route path="*" element={<NotFound />} />
                        </AnimatedRoutes>
                      </AppLayout>
                    </SubscriptionGuard>
                  </ModuleGuard>
                </ProtectedRoute>
              } />

              {/* CEO Super Admin */}
              <Route path="/ceo" element={<CeoLogin />} />
              <Route path="/ceo/dashboard" element={<CeoGuard><CeoLayout><CeoDashboard /></CeoLayout></CeoGuard>} />
              <Route path="/ceo/users" element={<CeoGuard><CeoLayout><CeoUsers /></CeoLayout></CeoGuard>} />
              <Route path="/ceo/subscriptions" element={<CeoGuard><CeoLayout><CeoSubscriptions /></CeoLayout></CeoGuard>} />
              <Route path="/ceo/landing" element={<CeoGuard><CeoLayout><CeoLanding /></CeoLayout></CeoGuard>} />
              <Route path="/ceo/analytics" element={<CeoGuard><CeoLayout><CeoAnalytics /></CeoLayout></CeoGuard>} />
              <Route path="/ceo/notifications" element={<CeoGuard><CeoLayout><CeoNotifications /></CeoLayout></CeoGuard>} />
              <Route path="/ceo/settings" element={<CeoGuard><CeoLayout><CeoSettings /></CeoLayout></CeoGuard>} />
              <Route path="/ceo/appearance" element={<CeoGuard><CeoLayout><CeoAppearance /></CeoLayout></CeoGuard>} />

              <Route path="*" element={<NotFound />} />
            </AnimatedRoutes>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />}
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
