Crop and disease inference assets

The backend loads these files from this directory:
- best_resnet18_disease.pth: ResNet18 disease checkpoint (29 classes).
- resnet18_class_mapping.json: disease class names and indices.
- crop/crop_model.pth: MobileNetV2 crop classifier.
- crop/crop_feature_profiles.npz: feature centroids and rejection thresholds for crop classification.

The crop stage supports Soybean, Corn_(maize), Grape, Tomato, Potato, Pepper,_bell, and Strawberry. It rejects low-confidence and out-of-distribution images before disease inference. Upload a clear, close photo of one leaf.
