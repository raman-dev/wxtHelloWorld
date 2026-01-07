export default defineContentScript({
  matches: ['*://*.google.com/*'],
  main() {
    console.log('Hello content.');
    const body = document.querySelector("body");
    if (body != null){
      body.style.backgroundColor="lavender";
    }
  },
});
