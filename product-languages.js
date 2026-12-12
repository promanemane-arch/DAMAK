/* Shared DAMAK product-page translations. Use ?lang=en-GB, ?lang=sv-SE, or ?lang=da-DK. */
(() => {
  const locale = new URLSearchParams(location.search).get("lang") || "en-US";
  const prices = {"en-GB":"£39.90", "sv-SE":"549 kr", "da-DK":"369 kr"};
  const checkoutLinks = {"en-GB":"https://buy.stripe.com/bJe6oH3SW9E33Ut50Gebu01", "sv-SE":"https://buy.stripe.com/3cIeVd4X08zZ9eN1Ouebu02", "da-DK":"https://buy.stripe.com/3cIeVdahk6rRfDbbp4ebu03"};
  const comparePrices = {"en-US":"$158", "en-GB":"£79.80", "sv-SE":"1 098 kr", "da-DK":"738 kr"};
  if (!(locale in prices)) return;
  document.documentElement.lang = locale;
  localStorage.setItem("damak-product-market", locale);
  const price = prices[locale];
  const isUK = locale === "en-GB";
  if (isUK) {
    document.title = "CardioBeam Interactive Projector | DAMAK";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = "Shop CardioBeam, the interactive floor projector. Christmas offer with free UK delivery this week.";
  } else {
    const data = {"sv-SE":{"price":"549 kr","copy":{"Open menu":"Öppna menyn","Close menu":"Stäng menyn","Damak home":"Till DAMAKs startsida","Home":"Hem","CardioBeam":"CardioBeam","Open cart":"Öppna varukorgen","Product images":"Produktbilder","Main product image":"Huvudbild av produkten","Interactive game on floor":"Interaktivt spel på golvet","Product details":"Produktdetaljer","Comparison image":"Jämförelsebild","Product demonstration animation":"Produktdemonstration","CardioBeam floor projection product image":"CardioBeam-projektor för golvprojektion","Move • Play • Repeat":"Rör dig • Lek • Upprepa","50+ orders":"50+ beställningar","in the last 24h":"under de senaste 24 timmarna","5 out of 5 stars":"5 av 5 stjärnor","(1061 Reviews)":"(1 061 recensioner)","“I absolutely love this workout projector! 🥹🏃 The second you see it, you'll know you need one. It's so easy to use, and seeing the game light up right under your feet makes every workout feel even more fun! 💚✨”":"”Jag älskar verkligen den här träningsprojektorn! 🥹🏃 Så fort du ser den kommer du att förstå att du vill ha en. Den är så enkel att använda, och när spelet lyser upp precis under fötterna blir varje träningspass ännu roligare! 💚✨”","4 GAME MODES":"4 SPELLÄGEN","PLUG IN & PLAY · NO PHONE OR APP":"ANSLUT OCH SPELA · INGEN MOBIL ELLER APP","One clear price · $79. Free shipping during Christmas offer.":"50% RABATT · 549 kr med fri frakt denna vecka.","Interactive floor-projection workout concept":"Interaktiv träningsupplevelse med golvprojektion","Designed for home cardio and active play":"Utformad för konditionsträning och aktiv lek hemma","Source page says it runs without a phone or app":"Enligt produktsidan kan den användas utan mobil eller app","ADD TO CART · $79":"LÄGG I VARUKORG · 549 kr","Guaranteed safe and secure checkout, powered by Stripe. Accepted payment methods include Visa, Mastercard, American Express, JCB, Discover, Diners Club and UnionPay.":"Säker och trygg betalning med Stripe. Betalningsmetoder: Visa, Mastercard, American Express, JCB, Discover, Diners Club och UnionPay.","SPECIAL CHRISTMAS OFFER · FREE DELIVERY THIS WEEK":"SÄRSKILT JULEERBJUDANDE · FRI FRAKT DENNA VECKA","":"Det här är verkligen den häftigaste lilla träningsprojektorn! Förvandla vardagsrummet till ett komplett konditionsspel utan att lämna hemmet!","A new kind of living-room play":"Ett nytt sätt att leka i vardagsrummet","Make movement feel like play":"Gör rörelse till lek","Instead of staring at another screen, follow the projected action on the floor and get moving in your own space. Use the gallery to see the floor-game imagery and a supplier-hosted demo.":"I stället för att titta på ännu en skärm följer du spelet som projiceras på golvet och rör dig hemma hos dig. I bildgalleriet kan du se bilder på golvspelet och en demonstration från leverantören.","Everything you need to play":"Allt du behöver för att spela","Bring the game off the screen and onto your floor.":"Flytta spelet från skärmen till golvet.","4 game modes":"4 spellägen","Mix up your movement with four interactive challenges.":"Variera rörelsen med fyra interaktiva utmaningar.","Projects onto the floor":"Projiceras på golvet","Turn a clear patch of floor into your play space.":"Förvandla en fri golvyta till din spelplan.","No phone or app":"Ingen mobil eller app","The product listing says you can play without a phone or app.":"Enligt produktbeskrivningen kan du spela utan mobil eller app.","Plug in and play":"Anslut och spela","Power it up and get moving at home.":"Starta projektorn och kom igång hemma.","See it in action":"Se den i action","Watch CardioBeam play":"Se CardioBeam i action","CardioBeam product demonstration":"Demonstration av CardioBeam","Your browser does not support HTML video.":"Din webbläsare stöder inte HTML-video.","REAL MOMENTS · REAL MOVEMENT":"RIKTIGA STUNDER · RIKTIG RÖRELSE","What customers are saying":"Vad kunderna säger","A more playful way to get moving at home.":"Ett roligare sätt att röra sig hemma.","Previous review":"Föregående recension","Next review":"Nästa recension","Swipe to read reviews":"Svep för att läsa recensioner","Customer review carousel":"Kundrecensioner","Customer holding the CardioBeam projector":"Kund med CardioBeam-projektorn","Verified customer":"Verifierad kund","Get it for your home workouts and you won't want to stop! 🥹💚 There's something special about seeing the game come to life on your floor. Such a fun way to stay active! 🏃✨":"Skaffa den till hemmaträningen – du kommer inte vilja sluta! 🥹💚 Det är något speciellt med att se spelet vakna till liv på golvet. Ett så roligt sätt att hålla sig aktiv! 🏃✨","CardioBeam set up in a customer’s home":"CardioBeam installerad hemma hos en kund","This is exactly what you've been looking for if you want home workouts that are simple and fun! 💚🥰 Perfect for cardio, HIIT, family game nights, and keeping your whole routine exciting! 🎁🏃":"Det här är precis vad du letat efter om du vill ha enkel och rolig träning hemma! 💚🥰 Perfekt för kondition, HIIT, spelkvällar med familjen och för att hålla träningsrutinen spännande! 🎁🏃","CardioBeam projecting a colorful game onto the floor":"CardioBeam projicerar ett färgglatt spel på golvet","You never realized how much fun a living room workout could be! 🥹💚 Seeing the game right on your floor makes every session feel so much more exciting! 🏃✨":"Du visste inte hur roligt ett träningspass i vardagsrummet kunde vara! 🥹💚 När spelet projiceras direkt på golvet känns varje pass mycket mer spännande! 🏃✨","New game available soon":"Nytt spel kommer snart","Mario and Sonic racing with the message New game available soon":"Mario och Sonic tävlar med texten Nytt spel kommer snart","CHRISTMAS OFFER:":"CHRISTMAS OFFER:","CardioBeam is $79 with free delivery this week only.":"CardioBeam kostar 549 kr med fri frakt denna vecka.","Legal notice":"Juridisk information","Terms":"Villkor","Shipping":"Frakt","Returns & refunds":"Returer och återbetalningar","Privacy":"Integritet","Contact":"Kontakt","Legal information":"Juridisk information","Your cart":"Din varukorg","Close cart":"Stäng varukorgen","Christmas offer: free delivery this week only":"Julerbjudande: fri frakt endast denna vecka","Estimated shipping timeline":"Beräknad leveranstid","Ordered today":"Beställd idag","Ships":"Skickas","Estimated delivery":"Beräknad leverans","Guaranteed safe and secure checkout, powered by Stripe. Accepted payment methods include Visa, Mastercard, American Express, JCB, Discover, Diners Club and UnionPay":"Säker och trygg betalning med Stripe. Betalningsmetoder: Visa, Mastercard, American Express, JCB, Discover, Diners Club och UnionPay"}},"da-DK":{"price":"369 kr","copy":{"Open menu":"Åbn menu","Close menu":"Luk menu","Damak home":"Til DAMAKs startside","Home":"Forside","CardioBeam":"CardioBeam","Open cart":"Åbn kurv","Product images":"Produktbilleder","Main product image":"Produktets hovedbillede","Interactive game on floor":"Interaktivt spil på gulvet","Product details":"Produktdetaljer","Comparison image":"Sammenligningsbillede","Product demonstration animation":"Produktdemonstration","CardioBeam floor projection product image":"CardioBeam-projektor til gulvprojektion","Move • Play • Repeat":"Bevæg dig • Leg • Gentag","50+ orders":"50+ bestillinger","in the last 24h":"inden for de seneste 24 timer","5 out of 5 stars":"5 ud af 5 stjerner","(1061 Reviews)":"(1.061 anmeldelser)","“I absolutely love this workout projector! 🥹🏃 The second you see it, you'll know you need one. It's so easy to use, and seeing the game light up right under your feet makes every workout feel even more fun! 💚✨”":"”Jeg er helt vild med denne træningsprojektor! 🥹🏃 Så snart du ser den, ved du, at du må eje en. Den er så nem at bruge, og når spillet lyser op lige under fødderne, bliver hver træning endnu sjovere! 💚✨”","4 GAME MODES":"4 SPILTILSTANDE","PLUG IN & PLAY · NO PHONE OR APP":"TILSLUT OG SPIL · INGEN TELEFON ELLER APP","One clear price · $79. Free shipping during Christmas offer.":"50% RABAT · 369 kr med gratis levering denne uge.","Interactive floor-projection workout concept":"Interaktiv træningsoplevelse med gulvprojektion","Designed for home cardio and active play":"Designet til konditionstræning og aktiv leg derhjemme","Source page says it runs without a phone or app":"Ifølge produktsiden kan den bruges uden telefon eller app","ADD TO CART · $79":"LÆG I KURV · 369 kr","Guaranteed safe and secure checkout, powered by Stripe. Accepted payment methods include Visa, Mastercard, American Express, JCB, Discover, Diners Club and UnionPay.":"Sikker betaling med Stripe. Betalingsmetoder: Visa, Mastercard, American Express, JCB, Discover, Diners Club og UnionPay.","SPECIAL CHRISTMAS OFFER · FREE DELIVERY THIS WEEK":"SÆRLIGT JULETILBUD · GRATIS LEVERING DENNE UGE","":"Det her er virkelig den sejeste lille træningsprojektor! Forvandl din stue til et komplet konditionsspil uden at forlade hjemmet!","A new kind of living-room play":"En ny måde at lege i stuen på","Make movement feel like play":"Gør bevægelse til leg","Instead of staring at another screen, follow the projected action on the floor and get moving in your own space. Use the gallery to see the floor-game imagery and a supplier-hosted demo.":"I stedet for at kigge på endnu en skærm følger du spillet, der projiceres på gulvet, og kommer i bevægelse derhjemme. Se billeder af gulvspillet og en demonstration fra leverandøren i galleriet.","Everything you need to play":"Alt, hvad du skal bruge for at spille","Bring the game off the screen and onto your floor.":"Flyt spillet fra skærmen og ned på gulvet.","4 game modes":"4 spiltilstande","Mix up your movement with four interactive challenges.":"Skift mellem fire interaktive udfordringer, og få variation i bevægelsen.","Projects onto the floor":"Projicerer på gulvet","Turn a clear patch of floor into your play space.":"Forvandl et frit gulvareal til din spilleplads.","No phone or app":"Ingen telefon eller app","The product listing says you can play without a phone or app.":"Ifølge produktbeskrivelsen kan du spille uden telefon eller app.","Plug in and play":"Tilslut og spil","Power it up and get moving at home.":"Tænd projektoren, og kom i gang derhjemme.","See it in action":"Se den i aktion","Watch CardioBeam play":"Se CardioBeam i aktion","CardioBeam product demonstration":"Demonstration af CardioBeam","Your browser does not support HTML video.":"Din browser understøtter ikke HTML-video.","REAL MOMENTS · REAL MOVEMENT":"ÆGTE ØJEBLIKKE · ÆGTE BEVÆGELSE","What customers are saying":"Det siger kunderne","A more playful way to get moving at home.":"En sjovere måde at bevæge sig derhjemme på.","Previous review":"Forrige anmeldelse","Next review":"Næste anmeldelse","Swipe to read reviews":"Swipe for at læse anmeldelser","Customer review carousel":"Kundeanmeldelser","Customer holding the CardioBeam projector":"Kunde med CardioBeam-projektoren","Verified customer":"Verificeret kunde","Get it for your home workouts and you won't want to stop! 🥹💚 There's something special about seeing the game come to life on your floor. Such a fun way to stay active! 🏃✨":"Brug den til din hjemmetræning – du får ikke lyst til at stoppe! 🥹💚 Der er noget særligt ved at se spillet komme til live på gulvet. En sjov måde at holde sig aktiv på! 🏃✨","CardioBeam set up in a customer’s home":"CardioBeam sat op hjemme hos en kunde","This is exactly what you've been looking for if you want home workouts that are simple and fun! 💚🥰 Perfect for cardio, HIIT, family game nights, and keeping your whole routine exciting! 🎁🏃":"Det er lige det, du har ledt efter, hvis du ønsker enkel og sjov træning derhjemme! 💚🥰 Perfekt til konditionstræning, HIIT, familieaftener med spil og en mere spændende træningsrutine! 🎁🏃","CardioBeam projecting a colorful game onto the floor":"CardioBeam projicerer et farverigt spil på gulvet","You never realized how much fun a living room workout could be! 🥹💚 Seeing the game right on your floor makes every session feel so much more exciting! 🏃✨":"Du vidste ikke, hvor sjov træning i stuen kunne være! 🥹💚 Når spillet vises direkte på gulvet, bliver hver træning meget mere spændende! 🏃✨","New game available soon":"Nyt spil kommer snart","Mario and Sonic racing with the message New game available soon":"Mario og Sonic kører om kap med teksten Nyt spil kommer snart","CHRISTMAS OFFER:":"CHRISTMAS OFFER:","CardioBeam is $79 with free delivery this week only.":"CardioBeam koster 369 kr med gratis levering denne uge.","Legal notice":"Juridisk information","Terms":"Vilkår","Shipping":"Levering","Returns & refunds":"Returnering og refusion","Privacy":"Privatliv","Contact":"Kontakt","Legal information":"Juridisk information","Your cart":"Din kurv","Close cart":"Luk kurven","Christmas offer: free delivery this week only":"Juletilbud: gratis levering kun denne uge","Estimated shipping timeline":"Forventet leveringstid","Ordered today":"Bestilt i dag","Ships":"Afsendes","Estimated delivery":"Forventet levering","Guaranteed safe and secure checkout, powered by Stripe. Accepted payment methods include Visa, Mastercard, American Express, JCB, Discover, Diners Club and UnionPay":"Sikker betaling med Stripe. Betalingsmetoder: Visa, Mastercard, American Express, JCB, Discover, Diners Club og UnionPay"}}}[locale];
    const copy = data.copy;
    document.title = locale === "sv-SE" ? "CardioBeam – interaktiv golvprojektor | DAMAK" : "CardioBeam – interaktiv gulvprojektor | DAMAK";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = locale === "sv-SE" ? "Upptäck CardioBeam, den interaktiva projektorn för golvet. Julerbjudande med fri frakt den här veckan." : "Oplev CardioBeam, den interaktive gulvprojektor. Julepris med gratis levering denne uge.";
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const tag = node.parentElement && node.parentElement.tagName;
      if (tag === "SCRIPT" || tag === "STYLE") continue;
      const raw = node.nodeValue, key = raw.trim();
      if (Object.prototype.hasOwnProperty.call(copy, key)) node.nodeValue = raw.replace(key, copy[key]);
    }
    const ticker = locale === "sv-SE" ? "❄ JULERBJUDANDE · FRI FRAKT DENNA VECKA · CARDIOBEAM 549 kr · RÖR DIG · LEK · UPPREPA ❄" : "❄ JULETILBUD · GRATIS LEVERING DENNE UGE · CARDIOBEAM 369 kr · BEVÆG DIG · LEG · GENTAG ❄";
    document.querySelectorAll(".announcement .ticker-track span").forEach(el => el.textContent = ticker);
  }
  if (isUK) {
    document.querySelectorAll(".announcement .ticker-track span").forEach(el => el.textContent = "❄ CHRISTMAS OFFER · FREE DELIVERY THIS WEEK · CARDIOBEAM £39.90 · MOVE · PLAY · REPEAT ❄");
  }
  document.querySelectorAll(".current-price, .cart-line-price").forEach(el => el.textContent = price);
  document.querySelectorAll(".compare-price").forEach(el => el.textContent = comparePrices[locale] || "$158");
  document.querySelectorAll(".discount-badge").forEach(el => el.textContent = locale === "sv-SE" ? "50% RABATT" : locale === "da-DK" ? "50% RABAT" : "50% OFF");
  document.querySelectorAll(".fine").forEach(el => el.textContent = locale === "en-GB" ? "50% OFF · £39.90 with free delivery this week only." : locale === "sv-SE" ? "50% RABATT · 549 kr med fri frakt denna vecka." : "50% RABAT · 369 kr med gratis levering denne uge.");
  document.querySelectorAll(".cta").forEach(el => {
    const label = el.querySelector(".cta-label");
    if (label) label.textContent = locale === "sv-SE" ? "LÄGG I VARUKORG · " + price : locale === "da-DK" ? "LÆG I KURV · " + price : "ADD TO CART · " + price;
  });
  document.querySelectorAll(".disclosure").forEach(el => el.innerHTML = locale === "en-GB" ? "<strong>CHRISTMAS OFFER:</strong> CardioBeam is £39.90 with free delivery this week only." : locale === "sv-SE" ? "<strong>JULERBJUDANDE:</strong> CardioBeam kostar 549 kr med fri frakt denna vecka." : "<strong>JULETILBUD:</strong> CardioBeam koster 369 kr med gratis levering denne uge.");
  const checkout = document.querySelector(".checkout-button");
  if (checkout) {
    const paymentLink = checkoutLinks[locale] || "";
    checkout.textContent = locale === "sv-SE" ? "Fortsätt till kassan" : locale === "da-DK" ? "Fortsæt til betaling" : "Continue to checkout";
    if (paymentLink) {
      checkout.href = paymentLink;
      checkout.removeAttribute("aria-disabled");
      checkout.style.pointerEvents = "";
      checkout.style.opacity = "";
      const oldNote = checkout.parentElement.querySelector(".checkout-note");
      if (oldNote) oldNote.remove();
    } else {
      checkout.href = "#stripe-link-required";
      checkout.setAttribute("aria-disabled", "true");
      checkout.style.pointerEvents = "none";
      checkout.style.opacity = ".55";
      const note = document.createElement("p"); note.className = "checkout-note";
      note.textContent = locale === "sv-SE" ? "SEK-betalningslänken måste läggas till innan sidan publiceras." : "Betalingslinket til DKK skal tilføjes, før siden offentliggøres.";
      checkout.insertAdjacentElement("afterend", note);
    }
  }
  const localizedLabels = locale === "sv-SE" ? {"Open menu":"Öppna menyn", "Open cart":"Öppna varukorgen", "Close cart":"Stäng varukorgen", "Previous review":"Föregående recension", "Next review":"Nästa recension"} : locale === "da-DK" ? {"Open menu":"Åbn menu", "Open cart":"Åbn kurv", "Close cart":"Luk kurven", "Previous review":"Forrige anmeldelse", "Next review":"Næste anmeldelse"} : {};
  document.querySelectorAll("[aria-label]").forEach(el => { if (localizedLabels[el.getAttribute("aria-label")]) el.setAttribute("aria-label", localizedLabels[el.getAttribute("aria-label")]); });
  const altCopy = locale === "sv-SE" ? {
    "CardioBeam floor projection product image":"CardioBeam-projektor för golvprojektion",
    "Main product image":"Huvudbild av produkten", "Interactive game on floor":"Interaktivt spel på golvet",
    "Product details":"Produktdetaljer", "Comparison image":"Jämförelsebild",
    "Product demonstration animation":"Produktdemonstration", "CardioBeam product demonstration":"Demonstration av CardioBeam",
    "Customer holding the CardioBeam projector":"Kund med CardioBeam-projektorn",
    "CardioBeam set up in a customer’s home":"CardioBeam installerad hemma hos en kund",
    "CardioBeam projecting a colorful game onto the floor":"CardioBeam projicerar ett färgglatt spel på golvet"
  } : locale === "da-DK" ? {
    "CardioBeam floor projection product image":"CardioBeam-projektor til gulvprojektion",
    "Main product image":"Produktets hovedbillede", "Interactive game on floor":"Interaktivt spil på gulvet",
    "Product details":"Produktdetaljer", "Comparison image":"Sammenligningsbillede",
    "Product demonstration animation":"Produktdemonstration", "CardioBeam product demonstration":"Demonstration af CardioBeam",
    "Customer holding the CardioBeam projector":"Kunde med CardioBeam-projektoren",
    "CardioBeam set up in a customer’s home":"CardioBeam sat op hjemme hos en kunde",
    "CardioBeam projecting a colorful game onto the floor":"CardioBeam projicerer et farverigt spil på gulvet"
  } : {};
  document.querySelectorAll("[alt], [aria-label]").forEach(el => ["alt", "aria-label"].forEach(attr => {
    const value = el.getAttribute(attr);
    if (altCopy[value]) el.setAttribute(attr, altCopy[value]);
  }));
  const holidayTranslations = {
    "sv-SE": {
      "CHRISTMAS OFFER":"JULERBJUDANDE",
      "SPECIAL CHRISTMAS OFFER":"SÄRSKILT JULEERBJUDANDE",
      "SPECIAL CHRISTMAS OFFER":"SÄRSKILT JULEERBJUDANDE",
      "Surprise gift included automatically":"Överraskningsgåva ingår automatiskt",
      "with every order placed in December.":"vid alla beställningar i december.",
      "Free delivery this week only.":"Fri frakt endast denna vecka.",
      "Your surprise gift is included automatically with every December order.":"En överraskningsgåva ingår automatiskt vid alla beställningar i december.",
      "Gift wrapping for Christmas":"Presentinslagning till jul",
      " — free and optional":" — gratis och valfri",
      "— free and optional":"— gratis och valfri",
      "Yes, wrap my order for Christmas — free":"Ja, slå in min beställning som julklapp — gratis",
      "Yes, wrap my order for Christmas":"Ja, slå in min beställning som julklapp",
      "If you select this option, your choice will be sent with the order so we can prepare your parcel with gift wrapping.":"Om du väljer det här alternativet följer ditt val med beställningen så att vi kan förbereda paketet med presentinslagning.",
      "Your surprise gift is included automatically with every December order.":"En överraskningsgåva ingår automatiskt vid alla beställningar i december.",
      " — free":" — gratis"
    },
    "da-DK": {
      "CHRISTMAS OFFER":"JULETILBUD",
      "SPECIAL CHRISTMAS OFFER":"SÆRLIGT JULETILBUD",
      "SPECIAL CHRISTMAS OFFER":"SÆRLIGT JULETILBUD",
      "Surprise gift included automatically":"Overraskelsesgave følger automatisk med",
      "with every order placed in December.":"ved alle bestillinger i december.",
      "Free delivery this week only.":"Gratis levering kun denne uge.",
      "Your surprise gift is included automatically with every December order.":"En overraskelsesgave følger automatisk med alle bestillinger i december.",
      "Gift wrapping for Christmas":"Julegaveindpakning",
      " — free and optional":" — gratis og valgfrit",
      "— free and optional":"— gratis og valgfrit",
      "Yes, wrap my order for Christmas — free":"Ja, pak min ordre ind til jul — gratis",
      "Yes, wrap my order for Christmas":"Ja, pak min ordre ind til jul",
      "If you select this option, your choice will be sent with the order so we can prepare your parcel with gift wrapping.":"Hvis du vælger denne mulighed, følger dit valg med ordren, så vi kan gøre pakken klar med gaveindpakning.",
      "Your surprise gift is included automatically with every December order.":"En overraskelsesgave følger automatisk med alle bestillinger i december.",
      " — free":" — gratis"
    }
  }[locale];
  if (holidayTranslations) {
    const holidayRoot = document.querySelector("#holiday-offer");
    const cartHolidayRoot = document.querySelector(".cart-holiday-offer");
    [holidayRoot, cartHolidayRoot].filter(Boolean).forEach(root => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode, key = node.nodeValue.trim();
        if (Object.prototype.hasOwnProperty.call(holidayTranslations, key)) node.nodeValue = node.nodeValue.replace(key, holidayTranslations[key]);
      }
      root.querySelectorAll("[aria-label]").forEach(el => {
        const label = el.getAttribute("aria-label");
        if (holidayTranslations[label]) el.setAttribute("aria-label", holidayTranslations[label]);
        else if (holidayTranslations[label.replace(" — free","")]) el.setAttribute("aria-label", holidayTranslations[label.replace(" — free","")]);
      });
    });
  }
  if (window.updateShippingDates) window.updateShippingDates();
})();

