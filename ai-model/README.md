# Modèle IA — Détection de maladies des plantes

## Workflow

1. **Entraînement** (`src/train.py`): Entraîne un modèle basé sur MobileNetV3 avec transfer learning sur le dataset PlantVillage.
2. **Conversion** (`src/convert_to_tfjs.py`): Convertit le modèle `.h5` au format TensorFlow.js pour qu'il fonctionne dans le navigateur (hors-ligne).
3. **Déploiement**: Les fichiers générés vont dans `frontend/public/models/`.

## Étapes

```bash
cd ai-model
pip install -r requirements.txt
python src/train.py          # Génère disease_model.h5
python src/convert_to_tfjs.py  # Génère model.json + weights.bin
```

## Dataset recommandé

- [PlantVillage Dataset](https://github.com/spMohanty/PlantVillage-Dataset) — Images de maladies de plantes (maïs, tomate, pomme de terre, etc.)