currentURL = null

document.addEventListener("keydown", function(event) {
    // Check if the 'H' key (key code 72) is pressed
    if (event.key === 'B' && currentURL !== null && event.ctrlKey) {
        window.location.href = currentURL;
    }})

chrome.storage.local.get("url", (result) => {
    if (result.url) {
        currentURL = result.url;
    }
})

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log("Message received in content.js:", message.action);

    if (message.action === "change_url") {

        let newURL = message.url;

        if (!newURL.startsWith("http://") && !newURL.startsWith("https://")) {
            newURL = "https://" + newURL;
        }
        currentURL = newURL;

        
        console.log("Changing URL to:", newURL);
        chrome.storage.local.set({ url: newURL });
    }

    if (message.action === "get_url") {
        console.log("Sending current URL to popup:", currentURL);
        sendResponse({ url:  currentURL});
    }
});