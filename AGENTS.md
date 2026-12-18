# Règles du dépôt — WarLike Node

## Ce dépôt

Un éditeur de compositing par graphe de nœuds dans le navigateur : fusion de couches, masques, détourage, rendu. Autonome : WarLike Engine n'en dépend pas et n'est pas modifié par ce dépôt. Le cœur du graphe (`graph-core.js`) est testable sans navigateur.

## Avant de proposer un changement

```sh
npm run check
npm test
npm run test:browser     # Playwright
```

## Interdit ici

- Modifier WarLike Engine, ou faire dépendre Node d'un autre dépôt WarLike pour fonctionner.
- Envoyer à un serveur les images ou vidéos de l'utilisateur : elles restent sur sa machine (WL-LOCAL-001).
- Casser les graphes enregistrés (WL-DATA-001). Clé : `warlike-node-graph-v1` ; un changement de format change le numéro et prévoit la reprise.
- Accepter un pack d'extensions sans le valider (`validateNodePresetPack`), ou en accepter un d'une autre origine que celle prévue dans `extensions.js`.
- Un script écrit dans une page, un `onclick="…"` ou une ressource d'un autre site : la politique est `script-src 'self'` (WL-WEB-004).
- Annoncer un mode de fusion, un masque ou un export comme disponible sans test qui le montre (WL-HONEST-001).

## Autorisations

- Travail sur branche dédiée ; cinq pull requests ouvertes au plus (WL-PR-005).
- Ouvrir une PR, fusionner, modifier `main`, déployer ou toucher à Cloudflare : autorisation explicite du propriétaire (WL-PR-006).

## Règles communes

Ce dépôt suit la bible de production WarLike (dépôt `WarLike-Bible-`). Quand les capacités changent, le README et la version changent dans la même PR (WL-WORK-004).
