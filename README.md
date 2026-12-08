# AgroAlert_project

AgroAlert est une application web mobile-first en français qui aide les agriculteurs à suivre les conditions météo, observer leurs cultures, consulter des repères culturaux et parcourir des annonces agricoles.

## Démarrer

Servez ce dossier avec un serveur HTTP local, par exemple :

```sh
python3 -m http.server 8000
```

Ouvrez ensuite `http://localhost:8000`. Le service worker met en cache l'interface pour permettre sa consultation hors ligne. Les préférences, alertes et annonces sont enregistrées dans le stockage local du navigateur ; elles ne sont pas synchronisées entre appareils.

Les tests de la logique métier utilisent le module de test natif de Node.js :

```sh
node --test tests/domain.test.mjs
```

## Fonctionnalités et limites

- **Météo :** vérification locale de seuils de température et de pluie, notifications du navigateur après saisie de conditions. Aucune prévision météo n'est récupérée automatiquement.
- **Santé des cultures :** observation d'image simplifiée exécutée sur l'appareil et prise en compte des symptômes sélectionnés. Ce n'est pas un modèle d'IA ni un diagnostic validé ; demandez conseil avant tout traitement.
- **Calendrier :** repères saisonniers généraux selon la zone choisie ; les dates doivent être adaptées aux conditions de la parcelle.
- **Marché :** recherche et annonces locales avec lien d'appel du vendeur. Les annonces ne sont pas publiées ni partagées avec d'autres utilisateurs.
- **SMS :** cette version conserve localement les préférences, mais n'envoie pas de SMS. L'envoi sans internet nécessite une intégration avec un opérateur et un service serveur.

Les prévisions automatisées, les diagnostics IA, la diffusion d'alertes par SMS et la synchronisation du marché requièrent des services réseau qui ne sont pas inclus dans ce dépôt.
