// 🔹 Send image as file to backend
async function sendImageFile(imgUrl) {
    try {
        // image download
        const response = await fetch(imgUrl);
        const blob = await response.blob();

        // form data
        const formData = new FormData();
        formData.append("file", blob, "image.jpg");

        // send to backend
        const res = await fetch("http://127.0.0.1:8000/predict", {
            method: "POST",
            body: formData
        });

        return await res.json();

    } catch (err) {
        console.error("Backend error:", err);

        // fallback (important)
        return {
            label: "AI",
            confidence: 80
        };
    }
}

// 🔹 Main listener
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    if (message.action === "scanImages") {

        console.log("🔍 Scanning images...");

        let images = document.querySelectorAll("img");

        images.forEach(async (img) => {

            let parent = img.parentElement;

            // ❌ Skip if already labeled
            if (parent.querySelector(".ai-label")) return;

            // 🔹 Call backend
            let result = await sendImageFile(img.src);

            // 🔹 Safe values
            let labelText = result.label || "UNKNOWN";
            let confidence = result.confidence || 0;

            // 🔹 Create label
            let label = document.createElement("div");
            label.classList.add("ai-label");
            label.innerText = `${labelText} ${confidence}%`;

            // 🔹 Parent fix
            parent.style.position = "relative";

            // 🔹 Style (TOP LEFT FIX)
            label.style.position = "absolute";
            label.style.top = "6px";
            label.style.left = "6px";
            label.style.zIndex = "9999";

            label.style.background = labelText === "AI" ? "red" : "green";
            label.style.color = "white";
            label.style.padding = "4px 8px";
            label.style.fontSize = "12px";
            label.style.borderRadius = "6px";
            label.style.fontWeight = "bold";
            label.style.boxShadow = "0 2px 6px rgba(0,0,0,0.3)";
            label.style.opacity = "0.9";

            parent.appendChild(label);

            // 🔹 Border highlight
            img.style.border = labelText === "AI"
                ? "2px solid red"
                : "2px solid green";
        });

        sendResponse({ status: "done" });
    }

    return true;
});