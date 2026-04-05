document.getElementById("scanBtn").addEventListener("click", async () => {
    try {
        let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        chrome.tabs.sendMessage(tab.id, { action: "scanImages" }, (response) => {
            console.log("Response:", response);
        });

    } catch (err) {
        console.error("Error:", err);
    }
});