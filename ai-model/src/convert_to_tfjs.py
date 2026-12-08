"""
Convertit un modèle Keras (.h5) au format TensorFlow.js pour le navigateur.
Usage: python src/convert_to_tfjs.py
"""

import tensorflowjs as tfjs
import tensorflow as tf

def convert(model_path: str = "disease_model.h5", output_dir: str = "../frontend/public/models"):
    print(f"Chargement du modèle: {model_path}")
    model = tf.keras.models.load_model(model_path)

    print(f"Conversion vers TensorFlow.js dans: {output_dir}")
    tfjs.converters.save_keras_model(model, output_dir)
    print("✅ Conversion terminée. Fichiers générés:")
    print("   - model.json")
    print("   - weights.bin (ou shards)")

if __name__ == "__main__":
    convert()