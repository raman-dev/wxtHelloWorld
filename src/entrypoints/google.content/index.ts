export default defineContentScript({
  matches: ['*://*.google.com/*'],
  main() {
    console.log('Change backgroundColor content script.');
    const body = document.querySelector("body");
    if (body != null){
      body.style.backgroundColor="lavender";
    }

    browser.runtime.onMessage.addListener((message) => {
      const body = document.querySelector("body");
      if (message.command === "changeBackground") {
        if (body != null){
          body.style.backgroundColor =
            '#' + Math.floor(Math.random() * 16777215).toString(16);
        }
      }
    });
  },
});
