"""
Entraînement du modèle de détection de maladies des plantes.
Dataset recommandé: PlantVillage (https://github.com/spMohanty/PlantVillage-Dataset)
"""

import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
import numpy as np

# Paramètres
IMG_SIZE = 224
BATCH_SIZE = 32
EPOCHS = 10
NUM_CLASSES = 2  # healthy / diseased (à étendre selon les maladies cibles)

def build_model(num_classes: int) -> keras.Model:
    """Construit un modèle léger basé sur MobileNetV3 (transfer learning)."""
    base_model = keras.applications.MobileNetV3Small(
        input_shape=(IMG_SIZE, IMG_SIZE, 3),
        include_top=False,
        weights="imagenet",
    )
    base_model.trainable = False

    inputs = keras.Input(shape=(IMG_SIZE, IMG_SIZE, 3))
    x = base_model(inputs, training=False)
    x = layers.GlobalAveragePooling2D()(x)
    x = layers.Dropout(0.2)(x)
    outputs = layers.Dense(num_classes, activation="softmax")(x)

    return keras.Model(inputs, outputs)

def main():
    model = build_model(NUM_CLASSES)
    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=1e-4),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"],
    )

    # TODO: Charger vos données d'entraînement ici
    # train_ds = ...
    # val_ds = ...

    print("Modèle prêt. Ajoutez votre dataset PlantVillage puis lancez l'entraînement.")
    model.summary()

    # Exemple (à décommenter avec vos données) :
    # model.fit(train_ds, validation_data=val_ds, epochs=EPOCHS)

    # Sauvegarder pour conversion TF.js
    model.save("disease_model.h5")
    print("✅ Modèle sauvegardé: disease_model.h5")

if __name__ == "__main__":
    main()