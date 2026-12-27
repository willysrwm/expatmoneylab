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

1. Modifiez l'objet, l'introduction et les deux liens du mois (guides réels pré-remplis).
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
change chaque mois ; avec 9 guides, tout le catalogue défile en 3 mois) +
lien permanent « Browse all guides ». Objet : *« Your monthly Expat Money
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

## 9. Accueil « vitrine » : carousel photos IA + voix de bienvenue

### 9.1 Carousel pleine largeur (style GeniVexa)

`src/components/site/hero-carousel.tsx` — bandeau photo **pleine largeur**
sous le texte d'intro, points cliquables en bas au centre, bouton
« Pause slideshow » en bas à droite, swipe tactile, pause au survol,
désactivé si « reduced motion ». Les 8 photos sont des **photos réalistes
générées par IA** : `public/showcase/showcase-1.jpg` … `showcase-8.jpg`
(1344×768, converties en JPG compressé). Pour changer une photo : remplacer
le fichier en gardant le même nom (textes des slides dans `SLIDES` du
composant). La boîte d'inscription Starter Kit est juste en dessous
(`HeroSignup`), avec le bouton haut-parleur en haut à droite de la carte.

### 9.2 Voix d'appel à l'inscription (multilingue : EN / FR / 中文)

Trois fichiers dans `public/audio/`, voix féminine douce (z-ai TTS
« tongtong »), invitant à s'inscrire pour le kit gratuit :

- `starter-kit-voice.mp3` — anglais (~23 s)
- `starter-kit-voice-fr.mp3` — français (~29 s)
- `starter-kit-voice-zh.mp3` — chinois (~24 s)

Composant `src/components/site/signup-voice.tsx` :

- **langue automatique** selon la langue du navigateur (fr* → FR,
  zh* → 中文, sinon EN) — Google Traduction ne peut PAS être détectée
  depuis le site (aucune API n'expose la langue choisie), la langue du
  navigateur est l'équivalent pratique ;
- sélecteur **EN | FR | 中文** en haut à droite de la carte : changer de
  langue rejoue l'invitation dans la langue choisie (choix mémorisé,
  localStorage `expat-voice-lang`) ;
- lecture à l'arrivée (si le navigateur bloque l'autoplay, la voix démarre
  à la première interaction du visiteur) ;
- **s'arrête dès que le visiteur commence à s'inscrire** (clic ou focus
  dans la carte `#starter-kit`) — les boutons de la voix ne comptent pas ;
- une fois par session de navigation (sessionStorage) ;
- bouton mute à côté des langues — le choix est mémorisé
  (localStorage `expat-voice`).

Pour changer un texte : régénérer le fichier
`z-ai tts -i "…" -o voice.wav --voice tongtong --speed 1.0` puis
`ffmpeg -i voice.wav -codec:a libmp3lame -b:a 72k public/audio/starter-kit-voice-XX.mp3`.

### 9.3 Menu horizontal de l'accueil

Sur la page d'accueil le menu de navigation est **horizontal et visible dès
`md`** (défilable sous `xl`, barre élargie `max-w-7xl` pour tout afficher) ;
les autres pages gardent le comportement d'origine (menu horizontal en
`xl` uniquement + menu 3-barres). C'est dans `src/components/site/header.tsx`
(prop `homeMode`).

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
   les dépendances.

### 10.3 Sauvegardes (ne « pas tout perdre d'un coup »)

- Code : GitHub (historique complet, gratuit) ;
- Liste emails : exporter régulièrement le CSV depuis `/admin` +
  export Brevo (Contacts → Exporter) — 2 clics, à faire 1×/mois ;
- Audit dépendances : 23 alertes (déc. 2026), toutes dans la chaîne de
  **build** (babel, browserslist, cross-spawn…), aucune dans le code
  déployé (Next.js 16.1.3 sain). À revue avec `npm audit` périodiquement
  — ne pas mettre à jour en masse à la veille d'une démo.
