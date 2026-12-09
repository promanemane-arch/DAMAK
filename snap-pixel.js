(() => {
  const pixelId = '7398e04c-ff03-41c3-b115-e958471de4f1';
  const consentKey = 'damak-marketing-cookies';
  const isProductPage = /product\.html$/.test(window.location.pathname);
  const isSuccessPage = /checkout-success\.html$/.test(window.location.pathname);

  function productMarket() {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    return fromUrl || localStorage.getItem('damak-product-market') || 'en-US';
  }

  function productValue() {
    const values = {
      'en-GB': { price: 39.90, currency: 'GBP' },
      'sv-SE': { price: 549, currency: 'SEK' },
      'da-DK': { price: 369, currency: 'DKK' }
    };
    return values[productMarket()] || { price: 79, currency: 'USD' };
  }

  function track(eventName, params) {
    if (typeof window.snaptr === 'function') window.snaptr('track', eventName, params || {});
  }

  function installPixel() {
    if (window.damakSnapPixelLoaded) return;
    window.damakSnapPixelLoaded = true;
    (function (e, t, n) {
      if (e.snaptr) return;
      const a = e.snaptr = function () {
        a.handleRequest ? a.handleRequest.apply(a, arguments) : a.queue.push(arguments);
      };
      a.queue = [];
      const script = t.createElement('script');
      script.async = true;
      script.src = n;
      const firstScript = t.getElementsByTagName('script')[0];
      firstScript.parentNode.insertBefore(script, firstScript);
    })(window, document, 'https://sc-static.net/scevent.min.js');

    window.snaptr('init', pixelId);
    if (!isSuccessPage) track('PAGE_VIEW');
    if (isProductPage) {
      track('VIEW_CONTENT', { item_ids: ['cardiobeam'], item_category: 'Interactive projector', ...productValue() });
      if (window.location.hash === '#addToCart') track('ADD_CART', { item_ids: ['cardiobeam'], ...productValue() });
    }
    if (isSuccessPage) {
      const sessionId = new URLSearchParams(window.location.search).get('session_id');
      const purchaseKey = sessionId ? `damak-snap-purchase-${sessionId}` : 'damak-snap-purchase-confirmation';
      const alreadySent = sessionId ? localStorage.getItem(purchaseKey) : sessionStorage.getItem(purchaseKey);
      if (!alreadySent) {
        const purchase = { item_ids: ['cardiobeam'], ...productValue() };
        if (sessionId) purchase.transaction_id = sessionId;
        track('PURCHASE', purchase);
        if (sessionId) localStorage.setItem(purchaseKey, 'sent');
        else sessionStorage.setItem(purchaseKey, 'sent');
      }
    }
  }

  const style = document.createElement('style');
  style.textContent = '.snap-consent{position:fixed;z-index:1000;left:16px;right:16px;bottom:16px;max-width:680px;margin:auto;padding:18px;border:1px solid #d9dfd7;border-radius:16px;background:#fff;color:#111;box-shadow:0 12px 42px #0003;font:14px/1.45 system-ui,sans-serif}.snap-consent p{margin:0 0 12px}.snap-consent a{color:#111;text-decoration:underline}.snap-consent-actions{display:flex;gap:9px;flex-wrap:wrap}.snap-consent button{border:1px solid #111;border-radius:9px;padding:9px 13px;background:#fff;color:#111;font:700 13px system-ui,sans-serif;cursor:pointer}.snap-consent button:first-child{background:#111;color:#fff}.snap-consent[hidden]{display:none}';
  document.head.appendChild(style);

  let consent = localStorage.getItem(consentKey);
  if (consent === 'accepted') installPixel();
  if (!consent) {
    const banner = document.createElement('aside');
    banner.className = 'snap-consent';
    banner.setAttribute('aria-label', 'Cookie choices');
    banner.innerHTML = '<p>We use advertising cookies to measure visits and improve our ads. You can accept or reject them. <a href="privacy.html">Privacy policy</a></p><div class="snap-consent-actions"><button type="button" data-consent="accepted">Accept advertising cookies</button><button type="button" data-consent="rejected">Reject</button></div>';
    document.body.appendChild(banner);
    banner.addEventListener('click', event => {
      const choice = event.target.closest('[data-consent]');
      if (!choice) return;
      consent = choice.dataset.consent;
      localStorage.setItem(consentKey, consent);
      banner.remove();
      if (consent === 'accepted') installPixel();
    });
  }

  document.querySelectorAll('#addToCart, #stickyAdd').forEach(button => button.addEventListener('click', () => track('ADD_CART', { item_ids: ['cardiobeam'], ...productValue() })));
  document.querySelectorAll('.checkout-button').forEach(link => link.addEventListener('click', () => {
    localStorage.setItem('damak-product-market', productMarket());
    track('START_CHECKOUT', { item_ids: ['cardiobeam'], ...productValue() });
  }));
})();
