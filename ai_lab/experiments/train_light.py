import os
import numpy as np
from PIL import Image
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import joblib

# 1. Configuration
DATASET_PATH = "dataset/train" # Make sure you have folders: 'REAL' and 'FAKE' inside this
MODEL_PATH = "../backend_api/models/tech_hunters_light.pkl"
IMG_SIZE = (64, 64) # Small size for fast CPU training

def load_data():
    data = []
    labels = []
    
    print("📂 Loading Dataset...")
    
    # Load REAL Images (Label = 0)
    real_path = os.path.join(DATASET_PATH, "REAL")
    if os.path.exists(real_path):
        for img_name in os.listdir(real_path)[:500]: # Limit to 500 images for speed
            try:
                img = Image.open(os.path.join(real_path, img_name)).convert('RGB')
                img = img.resize(IMG_SIZE)
                # Flatten image (turn 64x64x3 matrix into a single list of numbers)
                img_flat = np.array(img).flatten()
                data.append(img_flat)
                labels.append(0)
            except:
                pass

    # Load FAKE Images (Label = 1)
    fake_path = os.path.join(DATASET_PATH, "FAKE")
    if os.path.exists(fake_path):
        for img_name in os.listdir(fake_path)[:500]:
            try:
                img = Image.open(os.path.join(fake_path, img_name)).convert('RGB')
                img = img.resize(IMG_SIZE)
                img_flat = np.array(img).flatten()
                data.append(img_flat)
                labels.append(1)
            except:
                pass

    return np.array(data), np.array(labels)

# 2. Main Training Logic
if __name__ == "__main__":
    X, y = load_data()
    
    if len(X) == 0:
        print("❌ Error: No images found! Check your 'dataset/train' folder.")
    else:
        # Split Data
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        # Initialize Random Forest (The Machine Learning Brain)
        print("🚀 Training Random Forest Model (CPU Optimized)...")
        clf = RandomForestClassifier(n_estimators=100, n_jobs=-1) # n_jobs=-1 uses all CPU cores
        clf.fit(X_train, y_train)
        
        # Test Accuracy
        preds = clf.predict(X_test)
        acc = accuracy_score(y_test, preds)
        print(f"✅ Model Trained! Accuracy: {acc * 100:.2f}%")
        
        # Save Model
        os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
        joblib.dump(clf, MODEL_PATH)
        print(f"💾 Model saved to {MODEL_PATH}")