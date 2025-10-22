document.addEventListener("DOMContentLoaded", async () => {
  console.log("Popup DOMContentLoaded");

  const urlInput = document.getElementById("url_input");
  const changeButton = document.getElementById("change_url");

  if (!urlInput || !changeButton) {
    console.log("Required elements not found in popup");
    return;
  }

  // Populate input with current URL from content script
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  if (tab.url === "chrome://new-tab-page/") {
    console.log("EXTENSIONS DO NOT WORK ON THIS PAGE");
  } else {
    chrome.tabs.sendMessage(tab.id, { action: "get_url" }, (response) => {
      if (response && response.url) {
        console.log("Received URL from content script:", response.url);
        urlInput.value = response.url;
      }
    });
  }

  // Handle button click
  changeButton.addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (tab.url === "chrome://new-tab-page/") {
      console.log("EXTENSIONS DO NOT WORK ON THIS PAGE");
      return;
    }

    let newUrl = urlInput.value.trim();
    if (newUrl === "") {
      console.log("No URL provided");
      return;
    }

    chrome.tabs.sendMessage(tab.id, { action: "change_url", url: newUrl });
  });
});
