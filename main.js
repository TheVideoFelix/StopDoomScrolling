let shortCount = 0
browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (tab && tab.url && tab.url.includes("youtube.com") && changeInfo.status === "complete") {


        if (tab.url.includes("short")) {
            if (shortCount > 1 ) {
            const target = "https://youtube.com/";
            shortCount=0;
            try {
                browser.tabs.update(tabId, { url: target });
            } catch (e) {
                console.error("Redirect failed", e);
            }
            }
            shortCount++;
        }
    }
});
