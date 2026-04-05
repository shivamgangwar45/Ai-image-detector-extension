import os
import requests
import time

REAL_PATH = "dataset/real"
AI_PATH = "dataset/ai"

os.makedirs(REAL_PATH, exist_ok=True)
os.makedirs(AI_PATH, exist_ok=True)

print("Downloading Images...")

def download(count, folder, name):
    for i in range(count):
        try:
            url = f"https://picsum.photos/300/300?random={i + time.time()}"
            r = requests.get(url, timeout=5)

            with open(f"{folder}/{name}_{i}.jpg", "wb") as f:
                f.write(r.content)

            if (i+1) % 50 == 0:
                print(f"{name}: {i+1} downloaded")

        except:
            continue


download(300, REAL_PATH, "REAL")
download(300, AI_PATH, "AI")

print("Dataset Ready")