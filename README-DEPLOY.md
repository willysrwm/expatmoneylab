# Mise en ligne sur Vercel — Expat Money Hub

Guide pas à pas pour mettre le site en ligne **gratuitement** sur Vercel (offre Hobby),
puis activer les revenus affiliés. Durée totale : ~20 minutes.

---

## 1. Mettre le site en ligne (gratuit)

### Méthode recommandée : GitHub + upload web (aucune commande à taper)

1. Ouvrez https://github.com/new → créez un dépôt (privé suffit), par exemple
   `expat-money-hub`. Ne cochez rien d'autre, cliquez **Create repository**.
2. Décompressez le fichier `expat-money-hub-site.zip` sur votre ordinateur.
3. Dans votre nouveau dépôt GitHub, cliquez **« upload an existing file »**
   (ou **Add file → Upload files**).
4. **Glissez le CONTENU du dossier décompressé** (les fichiers et dossiers
   `package.json`, `src`, `public`, `prisma`, etc. — PAS le dossier parent).
5. Vérifiez avant de valider : la liste des fichiers doit montrer
   `package.json`, `next.config.ts`, `src/`, `public/`, `prisma/` **à la racine**,
   pas enveloppés dans un sous-dossier.
6. Cliquez **Commit changes**.

### Import dans Vercel

7. Sur https://vercel.com → **Add New → Project** → sélectionnez le dépôt.
8. Dans **Framework Preset**, Vercel doit afficher **Next.js** automatiquement.
   - ✅ « Next.js » → laissez tout par défaut (Build and Output Settings ne se
     touche PAS), cliquez **Deploy**.
   - ❌ « Other » → vos fichiers ne sont pas à la racine du dépôt (voir
     Dépannage ci-dessous). Corrigez d'abord, n'appuyez pas sur Deploy.
9. ~2 minutes plus tard, votre site est en ligne sur
   `https://NOM-DU-PROJET.vercel.app` (gratuit, HTTPS inclus).

> 💡 Astuce : sur l'écran d'import, le **Project Name** devient votre adresse.
> Préférez un nom propre (ex. `expat-money-hub`) à un nom aléatoire.

> ⚠️ Avant de partager le site, faites le point 3 ci-dessous (liens affiliés).

## 2. Dépannage (les 3 blocages classiques)

| Symptôme | Cause | Solution |
|---|---|---|
| Framework Preset = **Other** | `package.json` n'est pas à la racine du dépôt (le dossier entier a été glissé au lieu de son contenu, ou le dépôt est vide) | Ouvrez `github.com/VOTRE-COMPTE/VOTRE-DEPOT` : si vous voyez un seul dossier ou rien → supprimez le contenu et re-uploadez le CONTENU du zip |
| Le bouton Deploy tourne sans fin ou échoue | Dépôt vide ou mauvais preset | Corrigez d'abord la racine du dépôt, puis relancez le Deploy |
| Le site déploie mais une page d'erreur apparaît | Regardez **Build Logs** (Deployments → dernier déploiement → Building) | Faites une capture du message d'erreur et envoyez-la |

**Test rapide après upload** : votre dépôt GitHub doit ressembler à ceci
(niveaux de fichiers, pas de dossier parent) :

```
mon-depot/
├── package.json        ← doit être visible dès la page d'accueil du dépôt
├── next.config.ts
├── bun.lock
├── prisma/
├── public/
└── src/
```

## 3. Base de données : ce qui change sur Vercel

Le formulaire email utilise SQLite. Sur Vercel, le site crée automatiquement sa
base dans `/tmp` : **le formulaire fonctionne** pour vos visiteurs, mais les
emails ne sont pas conservés durablement (stockage éphémère entre redémarrages).
C'est parfait pour la mise en ligne v1.

Deux options gratuites quand vous voulez une vraie collecte :

- **Option simple (recommandée au début)** : remplacez le formulaire par Tally.so
  ou Formspree (plan gratuit, ~100 soumissions/mois). Aucun code à maintenir.
- **Option sérieuse (quand le trafic suit)** : base Vercel Postgres (gratuit),
  `provider = "postgresql"` dans `prisma/schema.prisma`, puis redéploiement.

Le calculateur de frais, lui, est **100 % côté client** : il fonctionne
parfaitement partout, sans base de données.

## 4. Activer les liens affiliés (sinon : zéro revenu)

Les liens pointent actuellement vers les sites officiels avec des marqueurs
`YOUR_..._ID`. À remplacer dans `src/lib/data/affiliates.ts` :

| Partenaire | Programme | Où postuler | Commission indicative* |
|---|---|---|---|
| Wise | Wise Partners | wise.com (lien « Partners ») | ~£10–50 / client actif |
| Revolut | Revolut Affiliate | network de votre choix (CJ, Impact…) | jusqu'à ~£500 / client activé |
| eToro | via FlexOffers ou CJ | flexoffers.com / cj.com | CPA jusqu'à ~$250 ou rev-share |
| M1 Finance | via FlexOffers / CJ | idem | CPA variable |
| SoFi | SoFi Affiliate | sofi.com/referrals ou CJ | bonus par produit activé |

*Montants publicitaires constatés à la date du plan — vérifiez les barèmes réels
sur chaque plateforme au moment de votre inscription.

Ensuite : remplacez les `YOUR_XXX_ID`, poussez (`git push` ou nouvel upload),
Vercel redéploie tout seul.

## 5. SEO de démarrage (Semaine 1-2 du plan)

- [ ] Google Search Console : ajoutez la propriété `https://VOTRE-NOM.vercel.app`,
      soumettez le sitemap (`https://VOTRE-NOM.vercel.app/sitemap.xml` — à activer
      en ajoutant `app/sitemap.ts` quand vous ajoutez de vraies routes).
- [ ] Installez un analytics léger : Vercel Analytics (gratuit) ou Plausible.
- [ ] Remplacez `SITE.author` dans `src/lib/data/site.ts` par votre vrai nom
      (E-E-A-T : Google valorise un auteur identifiable).
- [ ] Renommez le site si « Expat Money Hub » ne vous convient pas (ex. GeniMoney) —
      tout est centralisé dans `src/lib/data/site.ts`.
- [x] Vérification Pinterest : balise `p:domain_verify` dans `metadata.other`
      (`src/app/layout.tsx`) — revendication du domaine
      expatmoneylab.com faite depuis Paramètres → « Lien vers Pinterest ».

## 6. Le nom de domaine : gratuit maintenant, 10 €/an dès que ça rapporte

Vous avez raison de commencer à coût zéro : `vercel.app` suffit pour les premières
semaines. **Mais** pour un blog affilié SEO, le domaine est LE premier achat rentable :

1. Achetez `expatmoneyhub.com` (~10 €/an chez Cloudflare ou Namecheap — au prix cost).
2. Vercel → votre projet → **Settings → Domains → Add** → suivez les DNS indiqués.
3. L'HTTPS est automatique, et Vercel redirige l'ancienne URL `.vercel.app` vers le
   nouveau domaine (redirection 301, le SEO suit).

Recommandation du plan : domaine au plus tard fin de M1, dès les 2-3 premiers
articles — c'est l'unique dépense tant que le budget est < 100 €.

## 7. Ajouter un article

Les articles vivent dans `src/lib/data/articles.ts` (tableau `ARTICLES`).
Copiez un bloc existant, changez slug/titre/blocs — le site crée automatiquement
la carte du guide et la page de lecture. Poussez sur GitHub → Vercel redéploie.

## 8. Emails : bienvenue, newsletter mensuelle, désabonnement

Le site tient exactement ce que la section Newsletter promet aux visiteurs :
**« One free email when you join, then one short update per month. No spam,
unsubscribe anytime. »**

### 8.1 Variables d'environnement (Vercel → Settings → Environment Variables)

| Variable | Obligatoire ? | Rôle |
|---|---|---|
| `BREVO_API_KEY` | Oui (déjà configurée) | Stockage des contacts + envoi des emails |
| `BREVO_SENDER_EMAIL` | **Oui pour l'email de bienvenue** | Adresse expéditeur, doit être validée dans Brevo → **Senders & Accounts** (l'email du compte Brevo est utilisé en secours) |
| `BREVO_SENDER_NAME` | Non (défaut « Expat Money Lab ») | Nom affiché dans la boîte du visiteur |
| `BREVO_LIST_ID` | Non | Ajoute chaque contact à une liste Brevo (id numérique) |
| `BLOB_READ_WRITE_TOKEN` | Oui (déjà configurée) | Copie durable de chaque email dans Vercel Blob |
| `LEADS_ADMIN_KEY` | Oui | Protège `/admin`, `/api/leads` et l'envoi mensuel |
| `UNSUBSCRIBE_SECRET` | Non (reprend `LEADS_ADMIN_KEY` sinon) | Signe les liens de désabonnement |

Après chaque ajout/modification de variable → **Redeploy** (Deployments → dernier
déploiement → ⋯ → Redeploy).

### 8.2 Email de bienvenue (le « free email » promis à l'inscription)

Dès qu'un visiteur s'inscrit, le site envoie automatiquement via Brevo
Transactional :

- objet : *« Welcome to Expat Money Lab — your free Starter Kit »*
- **en-tête de marque** : logo horizontal complet (icône globe + nom + tagline)
  sur bande blanche avec liseré teal — fichier `public/logo-email.png`,
  hébergé sur le site et référencé par URL absolue (Gmail ne rend ni SVG ni
  data-URI) ; le bloc entier est un lien vers le site
- bouton **Download the Starter Kit (PDF)** → `https://www.expatmoneylab.com/Expat_Money_Starter_Kit.pdf`
- rappel de la mise à jour mensuelle + lien **Unsubscribe** en un clic

Le même en-tête de marque est utilisé par la newsletter mensuelle
(`emailLogoHeader()` dans `src/lib/email.ts` — un seul endroit à modifier).

Chaque fiche abonné porte un drapeau `welcomeSent` (horodatage) :

- un **nouveau** inscrit reçoit le kit immédiatement,
- un inscrit **antérieur au système d'email** reçoit le kit à sa prochaine
  inscription (ou via le bouton **Renvoyer** de `/admin`) — jamais deux fois.

**Diagnostic en 30 secondes (sans inscription)** : dans `/admin`, section
**Email de test (diagnostic Brevo)**, entrez une adresse que vous consultez et
cliquez **Envoyer le kit de test**. La réponse exacte de Brevo s'affiche :
succès (« vérifiez la boîte et les spams ») ou cause précise de l'échec
(expéditeur non validé, quota atteint, clé sans droit SMTP…). Le journal
Vercel (`[WELCOME]`, `[WELCOME-TEST]`) garde aussi chaque trace.

### 8.3 Voir qui s'est inscrit : la page `/admin`

Ouvrez **`https://www.expatmoneylab.com/admin`** (page cachée, non indexée),
saisissez `LEADS_ADMIN_KEY` :

- **Abonnés newsletter** : tableau complet (email, source, date d'inscription,
  colonne **Kit** : badge « Envoyé » / « À renvoyer »), bouton **Rafraîchir**,
  export **CSV** ; la source des données est affichée (`vercel-blob` = stockage
  durable, `+ brevo` = contacts Brevo).
- **Renvoyer le kit** : un clic sur « Renvoyer » à droite d'un abonné renvoie
  l'email du Starter Kit à cette adresse (utile : « je n'ai rien reçu »).
- Les mêmes contacts existent aussi dans **Brevo → Contacts**.

### 8.4 Newsletter mensuelle (l'envoi convenu)

Dans `/admin`, section **Newsletter mensuelle** :

1. Modifiez l'objet, l'introduction et les **trois liens du mois** (guides réels
   pré-remplis — la promesse faite aux abonnés est de **3 articles par numéro**, plus
   le lien « Browse all guides » ajouté automatiquement). L'aperçu reflète
   exactement ce formulaire.
2. Cliquez **Aperçu** → vérifiez le rendu exact de l'email (rien n'est envoyé).
3. Cliquez **Envoyer maintenant à N abonné(s)** → confirmation, envoi à toute la
   liste, rapport envoyés/échecs affiché.

Chaque envoi passe par Brevo Transactional, contient un lien **Unsubscribe**
personnalisé et l'en-tête `List-Unsubscribe`. L'envoi manuel par URL marche
aussi : `https://www.expatmoneylab.com/api/newsletter/send?key=VOTRE_CLE&confirm=yes`.

#### Envoi automatique (Vercel Cron — déjà installé)

Un cron Vercel (`vercel.json`) appelle `/api/newsletter/send?mode=auto` le
**1er de chaque mois à 07:00 UTC** (10:00 Nairobi / 08:00–09:00 Paris). Le
contenu est construit automatiquement : **3 guides en rotation** (le trio
change chaque mois ; le catalogue complet défile en quelques mois, jamais le
même trio deux mois de suite) + lien permanent « Browse all guides » —
**toujours 3 articles**, conformément à la promesse. Objet : *« Your monthly Expat Money
update — <Mois> <Année> »*. En-tête de marque avec logo identique.

**Activation en 1 minute** : dans Vercel → Settings → Environment Variables,
créez `CRON_SECRET` (n'importe quel secret long — la même valeur que
`LEADS_ADMIN_KEY` convient). Sans cette variable, le cron reçoit un 403 et
**rien n'est envoyé** (sécurité) ; la newsletter reste alors manuelle via
`/admin`, ce qui fonctionne aussi très bien.

- **Aperçu de ce qui sera envoyé** :
  `https://www.expatmoneylab.com/api/newsletter/send?mode=auto&preview=1`
  avec l'en-tête `Authorization: Bearer VOTRE_CLE` — ou dans Vercel →
  Deployments → onglet **Cron Jobs** (historique des exécutions).
- S'il n'y a **aucun abonné**, le cron ne fait rien (aucun envoi, aucune erreur).
- Pour un mois où vous préférez un contenu rédigé à la main : envoyez-le
  simplement via `/admin` avant le 1er, puis retirez `CRON_SECRET` si vous ne
  voulez pas du double envoi (ou laissez : le contenu auto reste différent).

Le plan gratuit Brevo autorise ≈ 300 emails/jour : amplement suffisant au
démarrage ; quand la liste grandit, passez au plan Starter Brevo ou aux
campagnes Brevo (l'API n'est pas obligatoire pour cette étape).

### 8.5 Désabonnement (« unsubscribe anytime »)

Chaque email se termine par un lien signé (HMAC) :
`/api/unsubscribe?email=…&token=…`. Un clic → page de confirmation, et
l'adresse est retirée **partout d'un coup** : blacklistée dans Brevo, supprimée
de Vercel Blob et de la base locale. Personne ne peut désabonner l'adresse
d'un autre en devinant l'URL.

> **Garantie « 3 articles »** : côté serveur (`/api/newsletter/send`), tout envoi
> sans contenu personnalisé complet retombe sur le contenu automatique à 3 guides.
> Un numéro de newsletter ne peut plus partir avec moins de 3 articles, même par
> erreur de formulaire.

#### Piège connu : « blocked: due to blacklist user »

Brevo **accepte** l'appel d'envoi transactionnel vers un contact blacklisté
(HTTP 201) puis **bloque silencieusement** la livraison — l'événement du
contact passe de « Envoyé » à « Bloqué ». C'est normal après un
désabonnement : c'est même ce qui garantit le respect du refus.

Le code gère le cas : une **nouvelle inscription via le formulaire** (=
nouveau consentement explicite) retire automatiquement le contact des listes
noires Brevo (`emailBlacklisted: false` + retrait de la liste SMTP
« blocked contacts ») avant l'envoi du kit. L'outil de diagnostic
`/admin → Email de test` fait pareil.

Pour débloquer manuellement un contact dans Brevo :
**Contacts → recherchez l'email → ouvrez la fiche → ⋮ → Débloquer**, ou
**Transactionnel → Paramètres → Contacts bloqués → retirer l'adresse**.

## 9. Accueil « vitrine » : carousel photos IA + projecteur Starter Kit

### 9.1 Carousel pleine largeur (style GeniVexa)

`src/components/site/hero-carousel.tsx` — bandeau photo **pleine largeur**
sous le texte d'intro, points cliquables en bas au centre, bouton
« Pause slideshow » en bas à droite, swipe tactile, pause au survol,
désactivé si « reduced motion ». Les 8 photos sont des **photos réalistes
générées par IA** : `public/showcase/showcase-1.jpg` … `showcase-8.jpg`
(1344×768, converties en JPG compressé). Pour changer une photo : remplacer
le fichier en gardant le même nom (textes des slides dans `SLIDES` du
composant). La boîte d'inscription Starter Kit est juste en dessous
(`HeroSignup`).

### 9.2 Projecteur doré + bip doux sur le bouton « Free Starter Kit » (remplace la voix)

L'appel à l'inscription est volontairement minimal : un **bip doux**
(sinus 880 Hz généré en Web Audio dans le navigateur — **aucun fichier
audio** à héberger) toutes les ~2,6 s, et une **lumière spot dorée** qui
pulse sur le bouton vert « Free Starter Kit » du header, juste à gauche
d'un **badge cadeau doré** (l'icône cadeau balance doucement — même action
que le bouton, sur les deux modes : accueil et pages internes, plus le
bouton du menu 3-barres sur mobile).

Composant `src/components/site/starter-kit-spotlight.tsx` + classes CSS
`kit-spot-*` dans `globals.css` :

- s'allume et bip **dès l'ouverture du site** ; si le navigateur bloque
  l'audio avant la première interaction (politique d'autoplay), le bip
  démarre à la première interaction — la lumière, elle, démarre
  immédiatement ;
- **ne s'arrête que lorsque le visiteur clique sur le bouton vert** (ou le
  badge cadeau, ou se met à remplir la carte d'inscription) → arrêt
  immédiat, mémorisé pour toute la session de navigation (sessionStorage
  `kit-spot-stopped`) ;
- silencieux quand l'onglet est en arrière-plan ; lumière fixe (sans
  flash) si « reduced motion » ;
- aucun bouton visible côté visiteur (l'ancienne voix multilingue et ses
  pilules EN/FR/中文 + mute ont été retirées du code, ainsi que les mp3
  `public/audio/`).

Régler le bip : `BIP_INTERVAL_MS` et `BIP_VOLUME` en tête du composant ;
lumière : keyframes `kit-spot-halo` / `kit-spot-breathe` /
`kit-gift-wiggle` dans `globals.css`.

### 9.3 Menu horizontal de l'accueil

Sur la page d'accueil le menu de navigation est **horizontal et visible dès
`md`** (défilable sous `xl`, barre élargie `max-w-7xl` pour tout afficher) ;
les autres pages gardent le comportement d'origine (menu horizontal en
`xl` uniquement + menu 3-barres). C'est dans `src/components/site/header.tsx`
(prop `homeMode`).

### 9.4 Badge saisonnier « Happy New Year 2027 »

Petit objet animé fixé en bas à gauche de **toutes** les pages (monté une
seule fois dans `src/app/layout.tsx` → composant
`src/components/site/new-year-badge.tsx`) : flottement doux + halo doré
pulsant + texte or qui brille + deux étincelles. Affiché du **1er au 7
janvier 2027 inclus** — la fenêtre est vérifiée dans le navigateur au
montage (`Date.now()` vs bornes UTC dans le composant), donc il disparaît
tout seul le 8 janvier **sans redéploiement** ; le « × » le masque pour la
session (sessionStorage). Styles : bloc `.ny-badge` + keyframes `ny-*`
dans `globals.css` ; « reduced motion » = version calme et fixe. Calé à
102 px au-dessus du bas sur mobile / 52 px sur desktop pour ne jamais
couvrir la bande légale « © » du pied de page (hauteur de bande mesurée :
~98 px en mobile, ~46 px en desktop).

### 9.5 Contrat de survol des liens (v2)

Tout lien texte du site change de couleur au survol et au focus clavier :
émeraude foncé en clair, menthe en sombre, via la variable
`--eml-link-hover` — règle non-layered `a:not([class*="bg-"]):is(:hover,
:focus-visible)` dans `globals.css` (elle bat aussi bien les utilitaires
de couleur persistants que les `hover:text-*`). La v1 excluait les liens
portant déjà un `hover:text-*` : c'était la cause des liens « qui ne font
que se souligner ou changent à peine » signalés par le propriétaire (liens
du footer gris-menthe → blanc, liens de navigation à teinte quasi
identique) ; la v2 a supprimé cette exclusion. Seule exception : les blocs
à fond (`bg-*` — boutons, chips, cartes) gardent leur propre retour
visuel. Le pied de page, sombre dans les deux thèmes, re-scope la variable
en menthe claire (`footer { --eml-link-hover: … }`) pour rester lisible.
Vérifié par scripts Playwright : footer, liens d'article, ancien
`hover:text-*`, mode sombre, transition 180 ms intacte.

## 10. Sécurité du site (durcissement appliqué)

### 10.1 Ce qui est en place (dans le code)

- **Headers de sécurité** (`vercel.json` → `headers`, tous pages) :
  `Content-Security-Policy` (CSP stricte : scripts externes limités à
  Google Tag Manager + GA ; `frame-ancestors 'none'` ; `object-src 'none'`),
  `X-Frame-Options: DENY` (anti-clickjacking), `X-Content-Type-Options:
  nosniff`, `Referrer-Policy`, `Permissions-Policy` (caméra/micro/GPS
  bloqués), `Strict-Transport-Security` (HSTS 1 an) ;
- **Rate limiting applicatif** (`src/lib/rate-limit.ts`, par IP) :
  subscribe 5/min, unsubscribe 10/min, leads 30/min,
  newsletter/send 5/min, test-welcome 3/min → HTTP 429 au-delà ;
- **Comparaison de secrets en temps constant** (`src/lib/security.ts`,
  `crypto.timingSafeEqual`) : toutes les vérifications de clé admin / token
  HMAC (`/api/leads`, `/api/leads/backup`, `/api/newsletter/send`,
  `/api/newsletter/test-welcome`, `/api/unsubscribe`) ne peuvent plus être
  devinées par attaque temporelle ;
- **Nombre d'abonnés non public** : le GET `/api/subscribe` exige désormais
  `LEADS_ADMIN_KEY` (403 sinon) — la taille de la liste n'est pas une donnée
  publique ;
- **Anti-bot** : honeypot sur le formulaire (succès factice, rien stocké) ;
- **Anti-fishing des désabonnements** : lien signé HMAC-SHA256
  (UNSUBSCRIBE_SECRET) — impossible de désabonner autrui ;
- **Endpoints admin** protégés par `LEADS_ADMIN_KEY` (403 sans clé) ;
  `/admin` et `/api` sont `noindex` (header X-Robots-Tag) + exclus de
  robots.txt ;
- **Zéro secret dans le code** : aucune clé dans git (`.env*` ignoré et
  jamais commité), aucune clé dans le bundle client (vérifié), tout vit
  dans Vercel → Environment Variables.

### 10.2 À activer côté Vercel/GitHub (5 minutes)
1. **Vercel → Protection** : activer les règles de rate limiting du
   pare-feu (Vercel Firewall) sur `/api/*` — la limite applicative est
   par instance, celle de Vercel est globale ;
2. **Vercel → Authentication** : forcer la 2FA sur le compte Vercel
   (GitHub aussi) — un mot de passe volé = site volé ;
3. **GitHub → Settings → Dependabot alerts** : alertes automatiques sur
   les dépendances ;
4. **Vercel → Analytics** : activer Web Analytics — le code est déjà intégré
   (`@vercel/analytics` dans le layout ; script same-origin `/_vercel/insights`,
   compatible avec la CSP existante). Données utiles : pages les plus vues,
   pages de sortie, référents — les KPI simples de la feuille de route.

### 10.3 Sauvegardes (ne « pas tout perdre d'un coup »)

- Code : GitHub (historique complet, gratuit) ;
- **Liste emails — 3 copies dont 1 automatique** :
  1. Vercel Blob (enregistrement durable à chaque inscription) ;
  2. Brevo Contacts (mis à jour à chaque inscription) ;
  3. **Backup mensuel automatique** : le 1er de chaque mois à 08:00 UTC le
     cron Vercel appelle `/api/leads/backup` (Bearer CRON_SECRET) qui
     **envoie toute la liste en pièce jointe CSV** à l'adresse du
     propriétaire (résolution : LEADS_BACKUP_EMAIL → BREVO_SENDER_EMAIL →
     email du compte Brevo). Test manuel : `/api/leads/backup?key=…`
     (aperçu), `&confirm=yes` (envoi réel). Restauration : importer le CSV
     dans Brevo (Contacts → Import) et/ou repasser chaque adresse par
     l'API subscribe. ⚠️ La pièce jointe contient les adresses : boîte du
     propriétaire protégée par 2FA obligatoirement.
- Export manuel en 2 clics : `/admin` → Exporter CSV + Brevo → Exporter ;
- Audit dépendances : 23 alertes (déc. 2026), toutes dans la chaîne de
  **build** (babel, browserslist, cross-spawn…), aucune dans le code
  déployé (Next.js 16.1.3 sain). À revue avec `npm audit` périodiquement
  — ne pas mettre à jour en masse à la veille d'une démo.
