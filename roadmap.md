# Roadmap

- [ ] Corriger les notifications et l’insertion des images dans les descriptions de produits
- [ ] Améliorer la caisse sur PC avec un affichage lisible et adapté aux différentes tailles d’écran

- [x] Améliorer le panier avec photos, scanner caméra/torche, photos des commandes et suppression fluide des produits en ligne — compilation validée ; photos et balayage testés isolément sur mobile/tablette/PC
- [ ] Vérifier la caméra et la torche sur appareil réel ainsi que les écrans connectés — accès de test authentifié indisponible pour ce projet externe

- [x] Harmoniser tous les en-têtes : titres à gauche, actions contextuelles à gauche, ajout près de la recherche, boutique unifiée et thème uniquement sur Accueil

- [x] Harmoniser Gestion de stock, Produits en ligne, Factures et Devis en listes simples sans regroupement par période

- [x] Refonte responsive mobile/tablette/PWA : Bottom Sheets communs et Drawer latéral tactile

- [x] Harmoniser les pages mobiles : recherche sous le titre, filtres en pilules, bouton Ajouter dans l'en-tête et notifications réservées à l'accueil

- [x] Partie 1 : liens propres /boutique/{slug}/produit/{id}, route SPA, worker Cloudflare (cloudflare/og-worker.js + README), fonctions OG vérifiées en conditions réelles
- [x] Partie 2 : Telegram
  - [x] Table telegram_links (RLS propriétaire, realtime)
  - [x] telegram-webhook + send-telegram-notification déployées et testées
  - [x] TelegramSettings dans Paramètres (owner)
  - [x] Webhook Telegram enregistré (getWebhookInfo OK)
  - [x] Mémoire mise à jour (Telegram autorisé)
- [ ] Côté utilisateur : mettre stocknix.com chez Cloudflare + déployer cloudflare/og-worker.js (voir cloudflare/README.md), puis tester l'aperçu dans le débogueur Facebook
- [ ] Côté utilisateur : se connecter au bot @StocknixBot depuis Paramètres → Notifications Telegram (test réel)

- [x] Charger les 55 pages à la demande avec indicateur ; AuthHero fourni installé sans changement du panneau droit ni de Supabase ; connexion et FAQ vérifiées à 390 et 1440 px sans erreur ni débordement horizontal.

- [x] Refaire la barre latérale PC et le tableau de bord mobile dans un style minimaliste ; accès et données inchangés ; contrôles isolés à 320, 390, 790 et 1440 px sans débordement ni erreur. Vérification en session réelle indisponible (connexion au Supabase externe non accessible).

- [ ] Remplacer le style de navigation par une barre latérale anthracite et un dock mobile contrasté, sans modifier les accès.

- [x] Refaire l’accueil public dans le style Upwize, conserver les liens ; vérifié à 320, 390, 790 et 1440 px sans débordement ni erreur navigateur.
