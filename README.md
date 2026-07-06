# TSABA English Assistant — Déploiement sur Vercel

Ce dossier contient une version "prête à héberger" de l'application, qui
fonctionne en dehors de Claude.ai.

## Ce qu'il y a dans ce dossier

- `index.html` — l'application (identique à celle testée dans Claude.ai,
  avec deux adaptations : elle sauvegarde la progression dans le
  navigateur au lieu de `window.storage`, et elle appelle `/api/claude`
  au lieu d'appeler Anthropic directement).
- `api/claude.js` — une petite fonction serveur qui reçoit les requêtes
  de l'app, ajoute ta clé API Anthropic (gardée secrète côté serveur),
  et renvoie la réponse de Claude.
- `package.json` — fichier minimal pour que Vercel reconnaisse le projet.

## Étapes de déploiement (10-15 minutes, gratuit)

### 1. Récupère une clé API Anthropic
- Va sur https://console.anthropic.com
- Crée un compte si besoin, puis va dans "API Keys" → "Create Key"
- Copie la clé (elle commence par `sk-ant-...`), garde-la de côté

⚠️ Cette clé est liée à un compte facturé à l'usage (pas d'abonnement
Claude.ai classique). Tant que peu de monde utilise l'app, le coût
reste faible, mais surveille ta consommation dans la console Anthropic.

### 2. Mets ce dossier sur GitHub
- Crée un compte GitHub si tu n'en as pas (https://github.com)
- Crée un nouveau repository (par exemple `tsaba-english-assistant`)
- Mets-y les 3 fichiers/dossiers ci-dessus (via l'interface web
  "Upload files", ou avec git en ligne de commande)

### 3. Déploie sur Vercel
- Va sur https://vercel.com et crée un compte (tu peux te connecter
  directement avec ton compte GitHub)
- Clique "Add New..." → "Project"
- Choisis ton repository `tsaba-english-assistant`
- Vercel détecte automatiquement qu'il n'y a pas de framework
  particulier (laisse les réglages par défaut) — clique "Deploy" une
  première fois (ça va échouer à l'usage tant que la clé API n'est pas
  ajoutée, c'est normal, on la met à l'étape suivante)

### 4. Ajoute ta clé API en variable d'environnement
- Dans le projet Vercel → "Settings" → "Environment Variables"
- Nom : `ANTHROPIC_API_KEY`
- Valeur : ta clé copiée à l'étape 1
- Sauvegarde, puis va dans l'onglet "Deployments" et clique "Redeploy"
  sur le dernier déploiement (pour qu'il prenne en compte la variable)

### 5. C'est en ligne
Vercel te donne une URL du type `tsaba-english-assistant.vercel.app`.
N'importe qui avec ce lien peut utiliser l'application.

## Limites à connaître avant de partager largement

- **Pas de compte utilisateur, pas de synchronisation.** Chaque
  personne qui utilise le lien a sa progression sauvegardée dans SON
  PROPRE navigateur (localStorage). Si elle change d'appareil ou vide
  son cache, elle repart de zéro. Pour une vraie synchronisation
  multi-appareils, il faudrait ajouter des comptes + une base de
  données (ex. Supabase) — je peux t'aider à faire cette étape plus
  tard si besoin.
- **Pas de limite d'usage.** Toutes les conversations passent par TA
  clé API, donc TON compte Anthropic paie pour chaque utilisateur.
  Avant un partage large, pense à ajouter une protection simple (mot
  de passe d'accès, ou une limite de messages par jour) pour éviter une
  facture surprise.
- **La reconnaissance vocale** ne fonctionne que sur des navigateurs
  compatibles (Chrome en priorité) et nécessite l'autorisation du
  micro par l'utilisateur.

Teste d'abord avec ce lien toi-même, comme prévu, avant de le partager.
