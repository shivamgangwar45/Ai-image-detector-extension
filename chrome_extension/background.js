chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "scanNow",
    title: "Scan image for AI",
    contexts: ["image"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "scanNow") {
    fetch("http://127.0.0.1:8000/detect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: info.srcUrl })
    })
      .then(r => r.json())
      .then(data => {
        chrome.tabs.sendMessage(tab.id, {
          action: "showResult",
          status: data.status,
          score: data.score
        });
      })
      .catch(err => {
        console.error("Connection Error:", err);
      });
  }
});
