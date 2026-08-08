const CHECKOUT_SRC = "https://checkout.razorpay.com/v1/checkout.js";

// so clicking buy twice doesn't add two script tags
let loadPromise = null;

// loads the checkout script only when someone actually starts paying. if we put
// it in index.html it runs for everyone and pings razorpay on every page load.
export const loadRazorpay = () => {
  if (window.Razorpay) return Promise.resolve(window.Razorpay);

  if (!loadPromise) {
    loadPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = CHECKOUT_SRC;
      script.async = true;
      script.onload = () =>
        window.Razorpay
          ? resolve(window.Razorpay)
          : reject(new Error("Razorpay checkout loaded but is unavailable."));
      script.onerror = () => {
        // reset it so the next click can try again
        loadPromise = null;
        script.remove();
        reject(new Error("Couldn't reach Razorpay. Check your connection."));
      };
      document.body.appendChild(script);
    });
  }

  return loadPromise;
};
