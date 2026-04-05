
import torch
import torch.nn as nn
import torch.optim as optim
from torchvision import datasets, transforms, models
from torchvision.models import ResNet18_Weights
from torch.utils.data import DataLoader, random_split, Subset
import os
import random

# =====================
# SETTINGS
# =====================
DATA_DIR = "dataset"
BATCH_SIZE = 32
EPOCHS = 3
LR = 0.001
MAX_IMAGES = 10000

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# =====================
# TRANSFORMS
# =====================
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
])

# =====================
# LOAD DATASET
# =====================
dataset = datasets.ImageFolder(DATA_DIR, transform=transform)

# limit dataset to 10k images
indices = random.sample(range(len(dataset)), min(MAX_IMAGES, len(dataset)))
dataset = Subset(dataset, indices)

print(f"Total images used: {len(dataset)}")

# =====================
# SPLIT DATA
# =====================
train_size = int(0.7 * len(dataset))
val_size = int(0.15 * len(dataset))
test_size = len(dataset) - train_size - val_size

train_dataset, val_dataset, test_dataset = random_split(
    dataset, [train_size, val_size, test_size]
)

print(f"Train: {len(train_dataset)}, Val: {len(val_dataset)}, Test: {len(test_dataset)}")

# =====================
# DATALOADER
# =====================
train_loader = DataLoader(train_dataset, batch_size=BATCH_SIZE, shuffle=True)
val_loader = DataLoader(val_dataset, batch_size=BATCH_SIZE)
test_loader = DataLoader(test_dataset, batch_size=BATCH_SIZE)

# =====================
# MODEL (ResNet18)
# =====================
model = models.resnet18(weights=ResNet18_Weights.DEFAULT)

num_features = model.fc.in_features
model.fc = nn.Linear(num_features, 2)

model = model.to(DEVICE)

# =====================
# LOSS + OPTIMIZER
# =====================
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.parameters(), lr=LR)

# =====================
# TRAINING LOOP
# =====================
print("🚀 Training started...")

for epoch in range(EPOCHS):
    model.train()
    total_loss = 0

    for images, labels in train_loader:
        images, labels = images.to(DEVICE), labels.to(DEVICE)

        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)

        loss.backward()
        optimizer.step()

        total_loss += loss.item()

    avg_loss = total_loss / len(train_loader)

    print(f"✅ Epoch [{epoch+1}/{EPOCHS}] | Loss: {avg_loss:.4f}")

# =====================
# SAVE MODEL
# =====================
os.makedirs("models", exist_ok=True)
torch.save(model.state_dict(), "models/ai_detector.pth")

print("🎉 Model saved at models/ai_detector.pth")

