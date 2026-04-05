document.getElementById("scanBtn").addEventListener("click", async () => {

    const fileInput = document.getElementById("fileInput");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select an image first!");
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
        const res = await fetch("http://127.0.0.1:8000/predict-camera", {
            method: "POST",
            body: formData
        });

        if (!res.ok) {
            throw new Error("Server not responding");
        }

        const data = await res.json();

        console.log("Response:", data);

        document.getElementById("result").innerText =
            `${data.label} (${data.confidence}%)`;

    } catch (err) {
        console.error("Error:", err);
        alert("❌ Backend connect nahi ho raha!\nCheck karo:\n1. Backend chal raha ho\n2. Port 8000 correct ho");
    }
});