// Chatterbox HK quick answers.
// Runs entirely in the visitor's browser: no AI, no key, no cost, nothing sent anywhere.
(() => {
  // Dishes, prices, hours and combos are in menu.js
  const DATA = window.CHATTERBOX;
  if (!DATA) return;
  const CAFE = DATA.cafe, COMBOS = DATA.combos;
  const items = DATA.sections.flatMap(s => s.rows.filter(r => !r.heading).map(r => {
    const { hot, iced } = r, drink = r.cat === "Drinks";
    const label = !iced ? `RM ${hot}` : hot === "-" ? `RM ${iced}` : `Hot RM ${hot} · Iced RM ${iced}`;
    const cats = [r.cat, r.tags.includes("noodles") && "Noodles", r.tags.includes("desserts") && "Desserts"].filter(Boolean);
    return { ...r, cats, label, low: Math.min(...[hot, iced].filter(p => p && p !== "-").map(Number)), hot: !!iced && hot !== "-", iced: drink };
  }));
  const has = (item, tag) => item.tags.includes(tag);
  const inCat = (i, cat) => i.cats.some(c => cat.includes(c));
  const dishes = items.filter(i => i.cat !== "To add");

  // ---------- Understanding the question ----------
  const SAME = { kway: "hor", kuey: "hor", koay: "hor", kueh: "hor", teow: "fun", tiao: "fun", hefen: "hor", eggplant: "aubergine", brinjal: "aubergine", prawn: "prawn", shrimp: "prawn", udang: "prawn", curried: "curry", kari: "curry", ayam: "chicken", babi: "pork", ikan: "fish", sotong: "squid", calamari: "squid", veggie: "vegetable", yinyang: "yuenyeung", yuanyang: "yuenyeung", yuanyeung: "yuenyeung", mee: "noodle", pasta: "spaghetti", coca: "coke", cola: "coke", sprite: "7up", ribena: "blackcurrant", yangchow: "yangzhou", bihun: "vermicelli", beehoon: "vermicelli", teh: "tea", kopi: "coffee", susu: "milk", spam: "luncheon", cheesy: "cheese", macanese: "macau", bao: "bao", lala: "lala" };
  const SKIP = new Set("a an the and or of with in on to for is are do does did you your we i me my us it its that this have has got any some can could would want like get give show tell about what whats which how much many price cost rm one two three six piece filling please there here serve sell menu dish food eat drink best good great nice day house chatterbox extra under below less than not no so very really something anything made eating option choice meal try order recommend recommendation suggest time plus still from be if at by just also more iced hot cold warm cheap".split(" "));
  const stem = w => { w = w.length > 3 && /s$/.test(w) && !/ss$/.test(w) ? w.slice(0, -1) : w; return SAME[w] || w; };
  const plain = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['’]/g, "");
  const words = s => (plain(s).match(/[a-z0-9]+/g) || []).map(stem).filter(w => !SKIP.has(w) && w.length > 1);
  // Menu text mixes simplified and traditional characters, so compare in one form
  const TRAD = "雞飯餅鮮鴛鴦檸凍紅樂麵麥祿鹹魚蝦豬煲蘇國礦點開門電話嗎關幾時預訂過個辣鐘價錢當薦麼賣單車場號";
  const SIMP = "鸡饭饼鲜鸳鸯柠冻红乐面麦禄咸鱼虾猪煲苏国矿点开门电话吗关几时预订过个辣钟价钱当荐么卖单车场号";
  const han = s => [...s].map(c => { const i = TRAD.indexOf(c); return i < 0 ? c : SIMP[i]; }).join("");

  items.forEach(i => { i.words = new Set(words(i.name)); });
  const seen = {};
  items.forEach(i => i.words.forEach(w => { seen[w] = (seen[w] || 0) + 1; }));
  const close = (a, b) => { // one typo apart
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, off = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++off > 1) return false;
      if (a[i] === b[j + 1] && a[i + 1] === b[j]) { i += 2; j += 2; }
      else if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; }
    }
    return off + (a.length - i) + (b.length - j) <= 1;
  };
  const known = w => seen[w] ? w : w.length > 4 ? Object.keys(seen).find(k => k.length > 4 && close(w, k)) : undefined;

  const findDishes = (text, pool) => {
    const zh = han(text).match(/[\u4e00-\u9fff]{2,}/g);
    if (zh) {
      const hit = pool.filter(i => zh.some(z => han(i.zh).split("/").some(part => part.includes(z) || (part.length > 1 && z.includes(part)))));
      if (hit.length) {
        const exact = hit.filter(i => zh.includes(han(i.zh)));
        return exact.length ? exact : hit;
      }
    }
    const asked = [...new Set(words(text).map(known).filter(Boolean))];
    if (!asked.length) return [];
    const scored = pool.map(i => ({ i, s: asked.reduce((n, w) => n + (i.words.has(w) ? 1 + 1 / seen[w] : 0), 0), extra: [...i.words].filter(w => !asked.includes(w)).length })).filter(x => x.s > 0);
    const top = Math.max(0, ...scored.map(x => Math.floor(x.s)));
    const best = scored.filter(x => Math.floor(x.s) === top).sort((a, b) => a.extra - b.extra);
    const exact = best.filter(x => x.extra === 0);
    return (top > 1 && exact.length ? exact : best).map(x => x.i);
  };

  const CATS = [
    ["Starters", /\b(starters?|appeti[sz]ers?|snacks?|sides?|finger food)\b|小食/],
    ["Claypots", /\b(claypots?|signatures?)\b|煲仔/],
    ["From the wok", /\b(wok|stir[- ]?fr(y|ied)|mains?)\b|小炒/],
    ["Greens", /\b(greens|vegetables?|veggies?|veg|sayur)\b|蔬菜|青菜/],
    ["Rice", /\b(rice|nasi)\b|^(飯|饭)$/],
    ["Noodles", /\b(noodles?|mee|mein|pasta)\b|粉麵|粉面|[麵面]$/],
    ["Bread & toast", /\b(bread|toasts?|buns?|breakfast)\b|麵包|面包/],
    ["Desserts", /\b(desserts?|sweets?|sweet tooth|something sweet|pencuci mulut)\b|甜品/],
    ["Drinks", /\b(drinks?|beverages?|juices?|thirsty|minuman)\b|飲料|饮料|飲品|喝/]
  ];

  // ---------- Opening hours, always in Kuala Lumpur time ----------
  const openNow = (now = new Date()) => {
    const kl = new Date(now.getTime() + 8 * 3600e3), m = kl.getUTCHours() * 60 + kl.getUTCMinutes();
    if (m < CAFE.opens) return "We’re closed right now. We open at 10:30 AM today.";
    if (m >= CAFE.closes) return "We’re closed for the night. We open again at 10:30 AM tomorrow.";
    const left = CAFE.closes - m;
    return left <= 45 ? `We’re open, but we close in ${left} minute${left === 1 ? "" : "s"}. Call before you head over.` : "Yes, we’re open until 10:00 PM today.";
  };

  const FULL = { text: "Full menu", href: "menu.html" };
  const call = { text: `Call ${CAFE.phone}`, href: CAFE.tel };
  const insta = { text: "Instagram", href: CAFE.instagram };
  const START = ["Are you open now?", "What’s good here?", "Something spicy", "Options without meat", "Where are you?", "See the menu"];

  const list = (text, found, chips) => ({ text, items: found, foot: CAFE.charges, chips });
  const combo = n => { const [name, order, photos] = COMBOS[n]; return { name, order, photos }; };

  // "No meat", "vegetarian", "don't eat pork": suggest from what menu.js says is in each dish
  const NOT = "(?:no|not|non|without|dont eat|doesnt eat|cant eat|cannot eat|dont want|dont have|doesnt have|avoid|free of|tak makan|tanpa)(?: any| got)?[- ]";
  const DIET = new RegExp(`vegetarian|vegan|plant[- ]based|meat[- ]?(free|less)|${NOT}(meat|pork|beef|chicken|daging|babi)\\b|\\b(pork|beef|chicken)[- ]free\\b|吃素|素食|素菜|^素|素的|(不吃|不要|没有|沒有|無|无)(肉|猪|豬|牛|鸡|雞)`);
  const INSIDE = /\bcontains?\b|\b(does|do) (?!you|u |ya |they|we|i |(the|this|your) (cafe|shop|place|restaurant))[a-z].* (have|has|use)\b|(pork|egg|milk|dairy|beef|shrimp|fish|meat|alcohol|lard) in (the|it|that|this|your)\b/;
  let lastCat = [], before = []; // so "is there one without meat?" straight after "noodles" still means noodles
  const FOLLOW = /\b(one|ones|which|an option|those|these|them)\b|^(and |oh |or )*any (without|with no)\b/;
  const diet = t => {
    let cat = CATS.filter(c => c[1].test(t)).map(c => c[0]).filter(c => c !== "Greens");
    if (!cat.length && FOLLOW.test(t)) cat = before.filter(c => c !== "Greens");
    lastCat = cat;
    const one = ["pork", "beef", "chicken"].filter(m => new RegExp(`${NOT}${m}\\b|\\b${m}[- ]free\\b`).test(t) || (m === "pork" && /babi|不.?[猪豬]/.test(t)) || (m === "beef" && /(不吃|不要)牛/.test(t)) || (m === "chicken" && /(不吃|不要)[鸡雞]/.test(t)));
    const avoid = one.length ? one : ["pork", "beef", "chicken"];
    const strict = /vegetarian|vegan|plant|素/.test(t);
    let pool = dishes.filter(i => cat.length ? inCat(i, cat) : !inCat(i, ["Drinks", "Desserts", "Bread & toast"]));
    if (/\b(spicy|pedas)\b|[^酸]辣/.test(t)) pool = pool.filter(i => has(i, "spicy"));
    const safe = i => !i.inside.includes("?") && !avoid.some(m => i.inside.includes(m));
    let ok = pool.filter(safe);
    if (/\bfried\b/.test(t) && ok.some(i => /fried/i.test(i.name))) ok = ok.filter(i => /fried/i.test(i.name));
    const sea = i => i.inside.includes("fish") || i.inside.includes("seafood");
    const names = cat.join(" and ").toLowerCase(), where = cat.length ? ` in ${names}` : "", From = cat.length ? `In ${names}, ` : "";
    const rest = cat.length ? [`Anything ${one.length ? "without " + one.join(" or ") : "without meat"}`] : [];
    const chips = [...rest, "Greens", "See the menu"];
    const check = `I go by the menu, and sauces or stock can have more in them. ${avoid.includes("pork") ? "Our kitchen also cooks pork. " : ""}Please tell our staff what you don’t eat.`;
    if (one.length) {
      if (!ok.length) return { text: `I can’t see one without ${one.join(" or ")}${where}.`, chips, links: [call] };
      return { ...list(`${From}${From ? "these have" : "These have"} no ${one.join(" or ")} listed:`, [...ok].sort((a, b) => has(b, "pick") - has(a, "pick"))), warn: check, chips, links: [call] };
    }
    const green = ok.filter(i => !sea(i)).sort((a, b) => has(b, "vegetarian") - has(a, "vegetarian")), fish = strict ? [] : ok.filter(sea);
    if (!green.length && !fish.length) {
      const other = dishes.filter(i => safe(i) && i.inside.includes("veg") && !sea(i)).sort((a, b) => has(b, "vegetarian") - has(a, "vegetarian"));
      return { ...list(`I can’t see a meat-free one${where}. ${cat.includes("Rice") ? "You could have steamed rice (RM 3) with a vegetable dish:" : "These could work instead:"}`, cat.includes("Rice") ? other.filter(i => !inCat(i, ["Noodles"])) : other), warn: check, chips, links: [call] };
    }
    const marked = green.some(i => has(i, "vegetarian"));
    return {
      ...list(green.length ? `${From}${green.length === 1 ? (From ? "this one has" : "This one has") : (From ? "these have" : "These have")} no meat listed:` : `I can’t see a fully meat-free one${where}. If you eat seafood:`, green.length ? green : fish),
      extra: marked && green.length > 1 ? "The yi mein is the one marked vegetarian on our menu." : marked ? "It’s marked vegetarian on our menu." : "",
      then: green.length && fish.length ? { text: "If you eat fish and seafood:", items: fish } : null,
      warn: check, chips, links: [call]
    };
  };

  const TOPICS = [
    // Food safety comes first: never guess
    [/allerg|intoleran|gluten|celiac|coeliac|lactose|peanuts?\b|\bnuts?\b|\bmsg\b|ingredient|alahan|過敏|过敏/, () => ({ text: "Please ask our staff about allergies and ingredients before you order. I only know dish names, so I can’t promise what’s in them.", links: [call] })],
    [/\b(halal|muslim)\b|清真/, () => ({ text: "Our menu includes pork dishes. For anything about halal, please ask our staff.", links: [call] })],
    [DIET, t => diet(t)],
    [/\b(no|without|dont eat|cant eat|cannot eat|avoid|free of) (any )?(eggs?|seafood|shellfish|prawns?|shrimps?|fish|dairy|milk|garlic|onions?|cheese)\b|\b(egg|dairy)[- ]free\b|不吃|不要/, () => ({ text: "Sauces and stocks can have things I don’t know about, so please check that one with our staff.", links: [call] })],
    [INSIDE, () => ({ text: "I only know what’s on the menu, so please ask our staff what’s in a dish.", links: [call] })],

    [/\b(table for|a table|reserv\w*|book(ing)?|tempah\w*)\b|預訂|预订|訂位|订位/, () => ({ text: "I can’t take bookings here. Give us a call and ask for a table.", links: [call] })],
    [/\b(takeaways?|take[- ]?(away|out)|tapau|dabao|bungkus|deliver\w*|grab\w*|foodpanda|shopeefood)\b|外賣|外卖|打包/, t => /deliver|grab|panda|shopee/.test(t)
      ? { text: "I don’t have delivery details. Give us a call to check.", links: [call] }
      : { text: "We can pack food to take away. A takeaway box is RM 0.50. Call to order ahead.", links: [call] }],
    [/\b(holiday|cny|chinese new year|raya|christmas|new years?|deepavali|public holiday)\b/, () => ({ text: "Holiday hours can change. Check our Instagram or call before you come.", links: [insta, call] })],
    [/\b(open|opens|opening|close|closed|closes|closing|hours?|what time|last order|buka|tutup)\b|開門|开门|營業|营业|關門|关门|幾點|几点/, t => ({ text: openNow(), more: /last order/.test(t) ? "I don’t have a last-order time, so call if you’re coming late." : "Every day, 10:30 AM to 10:00 PM.", links: /last order/.test(t) ? [call] : [], chips: ["Where are you?", "What’s good here?"] })],
    [/\b(park|parking|parkir|valet)\b|停車|停车/, () => ({ text: "I don’t have parking details. We’re on Jalan Telawi 1, so the map will show what’s nearby.", links: [{ text: "Open map", href: CAFE.map }, call] })],
    [/\b(where|address|location|located|directions?|map|find you|di mana|alamat|get there|which floor|lrt|mrt)\b|地址|在哪|哪裡|哪里/, () => ({ text: `We’re upstairs at ${CAFE.address}.`, links: [{ text: "Open map", href: CAFE.map }], chips: ["Are you open now?"] })],
    [/\b(wifi|wi-fi|toilet|restroom|wheelchair|lift|elevator|high ?chair|baby chair|kids?|pets?|dogs?|plugs?|sockets?|aircon|birthday|corkage|payment|pay|card|cash|visa|tng|touch n go|qr|student|discount|promo\w*|jobs?|hiring|vacanc\w*)\b/, () => ({ text: "I don’t have the answer to that one. Our staff will know.", links: [call, insta] })],
    [/\b(phone|call|contact|number|whatsapp|telefon|speak to|talk to)\b|電話|电话/, () => ({ text: `Our number is ${CAFE.phone}.`, links: [call] })],
    [/\b(instagram|insta|ig|social)\b/, () => ({ text: "We’re @chatterbox_malaysia. Seasonal specials and events go up there.", links: [insta] })],
    [/\b(specials?|this week|weekly)\b|特價|特价|特色/, () => ({ text: "This week’s specials have their own page.", links: [{ text: "Weekly specials", href: "specials.html" }], chips: ["What’s good here?"] })],
    [/\breviews?\b/, () => ({ text: "Enjoyed your meal? We’d love a Google review.", links: [{ text: "Leave a review", href: CAFE.review }] })],
    [/\b(sst|tax|service charge)\b/, () => ({ text: "Menu prices are before 16% SST and service charge, which are added to the bill." })],
    [/\b(are you (an? )?(ai|bot|robot|human|real)|chatgpt|who are you)\b/, () => ({ text: "I’m a simple helper, not an AI or a person. I look up our menu and opening hours.", chips: START })]
  ];

  const answer = raw => {
    const t = plain(raw).trim(), pool = dishes;
    before = lastCat; lastCat = [];
    for (const [test, reply] of TOPICS) if (test.test(t)) return reply(t);

    if (/\b(plain|white|steamed) rice\b(?!.*(chicken|pork|claypot))/.test(t)) return list("Here it is:", items.filter(i => i.name === "Steamed Rice"));

    const budget = /\bcheap(est|er)?\b/.test(t) ? [0, 15] : t.match(/(?:under|below|less than|max|within|bawah)\s*(?:rm|myr)?\s*(\d+(?:\.\d+)?)/) || t.match(/(?:rm|myr)\s*(\d+(?:\.\d+)?)\s*(?:or less|and below|max|budget)/);
    const mild = /\b(not|non|no|isnt|without|less|tak)[- ]*(too |so |very |that )?(spicy|spice|chilli|pedas)\b|\bmild\b|不辣/.test(t);
    const spicy = !mild && /\b(spicy|spice|chilli|pedas)\b|辣/.test(t) && !/酸辣/.test(t);
    const cat = CATS.filter(c => c[1].test(t)).map(c => c[0]);
    if (cat.length > 1 && cat.includes("From the wok")) cat.splice(cat.indexOf("From the wok"), 1);
    if (cat.length) lastCat = cat;
    const filters = [];
    if (budget) filters.push(i => i.low <= +budget[1]);
    if (mild) filters.push(i => !has(i, "spicy"));
    if (spicy) filters.push(i => has(i, "spicy"));
    const fit = pool.filter(i => filters.every(f => f(i)));

    if (/\b(surprise|random|decide for me|you (pick|choose)|anything)\b/.test(t) && !filters.length && !cat.length) {
      const picks = pool.filter(i => i.photo), one = picks[Math.floor(Math.random() * picks.length)];
      return { text: "How about this?", items: [one], foot: CAFE.charges, chips: ["Surprise me", "See the menu"] };
    }

    // "Fried veggie noodles": dishes in that section that come with vegetables, vegetarian first
    const main = cat.filter(c => c !== "Greens");
    if (main.length && cat.includes("Greens") && !/non[- ]?veg/.test(t)) {
      lastCat = main;
      let leafy = fit.filter(i => inCat(i, main) && i.inside.includes("veg"));
      if (/\bsoup\b/.test(t)) leafy = leafy.filter(i => /soup/i.test(i.name)); else if (/\bfried\b/.test(t)) leafy = leafy.filter(i => !/soup/i.test(i.name));
      const plainVeg = i => i.inside.every(x => x === "veg");
      leafy = leafy.sort((a, b) => plainVeg(b) - plainVeg(a) || has(b, "pick") - has(a, "pick")).slice(0, 4);
      if (leafy.length) return { ...list(`${main.join(" and ")} with vegetables:`, leafy), extra: plainVeg(leafy[0]) ? `${has(leafy[0], "vegetarian") ? "The first one is marked vegetarian" : "The first one has no meat listed"}.${leafy.length > 1 ? " The others have meat or seafood too." : ""}` : "These have meat or seafood too. Add a plate of greens for more veg.", chips: ["Which have no meat?", "Greens"] };
    }

    if (filters.length) {
      // "Is the fish head spicy?" is about one dish, so answer yes or no
      const about = spicy && /^(is|are|how)\b/.test(t) ? findDishes(raw.replace(/spic[ye]|chilli/gi, " "), pool) : [];
      if (about.length === 1) return list(has(about[0], "spicy") ? "Yes, it’s marked spicy on our menu." : "It isn’t marked spicy on our menu.", about);
      const named = findDishes(raw.replace(/spic[ye]|chilli|pedas|辣|rm|\d+/gi, " "), fit);
      let found = cat.length ? fit.filter(i => inCat(i, cat)) : named.length ? named : fit;
      if (!cat.length && !named.length && budget) found = fit.filter(i => i.cat !== "Drinks");
      // Chef's picks first
      found = [...found].sort((a, b) => has(b, "pick") - has(a, "pick"));
      const bits = [spicy && "marked spicy", mild && "not marked spicy", budget && `RM ${budget[1]} or less`].filter(Boolean).join(", ");
      if (!found.length) return { text: `I can’t find anything ${bits} there.`, chips: ["See the menu", "What’s good here?"] };
      return list(`These are ${bits} on our menu:`, found, ["What’s good here?", "See the menu"]);
    }

    if (/\b(for (two|2)|couple|date|with (a )?friends?|family|group|shar(e|ing)|for (3|4|5|6|three|four|five|six))\b/.test(t)) {
      return { text: "This one’s made for sharing. Add steamed rice and greens, and more dishes for a bigger group.", combos: [combo(3)], chips: ["Greens", "Drinks"] };
    }
    if (/\b(combos?|sets?|pair\w*|goes? with|go well)\b/.test(t)) return { text: "These go nicely together, if you’d like some ideas:", combos: COMBOS.map((c, n) => combo(n)) };
    if (/\b(whats good|what is good|recommend\w*|suggest\w*|popular|best ?sellers?|favou?rites?|must[- ]try|chefs? picks?|special(s|ty|ties)?|what should i|sedap|hungry)\b|推薦|推荐|招牌/.test(t) || (/\b(best|good)\b/.test(t) && (cat.length || !words(raw).some(known)))) {
      const pick = cat.length ? pool.filter(i => inCat(i, cat) && has(i, "pick")) : [];
      if (pick.length) return list("Our chef’s picks:", pick);
      return list("Start with our signature dishes:", dishes.filter(i => i.photo && has(i, "pick") && i.cat !== "Drinks").slice(0, 6), ["Combo ideas", "Surprise me", "See the menu"]);
    }

    if (/\bmenu\b|菜單|菜单/.test(t) && !cat.length) return { text: "What are you in the mood for?", links: [FULL], chips: DATA.sections.map(s => s.name).filter(n => n !== "To add") };

    // A plain category ("Noodles", "any desserts?") shows that section; anything more specific is a dish search
    const specific = words(raw).map(known).filter(Boolean).filter(w => !cat.some(c => CATS.find(x => x[0] === c)[1].test(w)));
    if (cat.length && !specific.length) {
      const all = pool.filter(i => inCat(i, cat));
      const temp = /\b(hot|warm|panas)\b/.test(t) ? "hot" : /\b(iced?|cold|sejuk)\b/.test(t) ? "iced" : null;
      return list(`${cat.join(", ")}:`, temp ? all.filter(i => i[temp]) : all, ["See the menu", "Are you open now?"]);
    }
    if (cat.includes("Drinks") && /\b(hot|warm|iced?|cold)\b/.test(t)) return list("Drinks:", pool.filter(i => i.cat === "Drinks" && (/\b(hot|warm)\b/.test(t) ? i.hot : i.iced)));
    if (/\bseafood\b|海鮮|海鲜/.test(t) && specific.length < 2) return list("Our seafood dishes:", pool.filter(i => /fish|prawn|squid|seafood|cuttlefish|shrimp|tuna/i.test(i.name)));

    // "Beef noodles" means beef within the noodles section, hor fun included
    let found = cat.length ? findDishes(specific.join(" "), pool.filter(i => inCat(i, cat))) : [];
    if (!found.length) found = findDishes(raw, items);
    if (found.length) {
      if (found.length === 1) {
        const n = COMBOS.findIndex(c => c[1].includes(found[0].name.split(",")[0]));
        return { text: "Here it is:", items: found, foot: CAFE.charges, story: true, combos: n < 0 ? null : [combo(n)], comboText: "Goes well as:" };
      }
      return list("Here’s what I found:", found);
    }

    if (/^(hi|hello|hey|yo|helo|good (morning|afternoon|evening)|hai|你好|哈囉|哈喽|nei ho)\b|^你好/.test(t)) return { text: "Hello! What would you like to know?", chips: START };
    if (/\b(thanks?|thank you|thx|tq|ty|terima kasih|cheers|bye)\b|謝|谢|多謝/.test(t)) return { text: "You’re welcome. See you upstairs!" };
    return { text: "I don’t know that one. I can help with the menu, opening hours and directions, or you can call us.", links: [call], chips: START.slice(0, 4) };
  };

  // ---------- The chat window ----------
  const css = `
    .ask { position: fixed; z-index: 20; right: max(20px, env(safe-area-inset-right)); bottom: calc(20px + env(safe-area-inset-bottom)); min-height: 52px; padding: 0 24px; border: 0; border-radius: 99px; background: var(--ink); color: var(--paper); font: inherit; font-weight: 600; cursor: pointer; box-shadow: 0 0 0 1px var(--paper), 0 8px 24px rgb(27 25 22 / .22); transition: background .2s, transform .5s var(--glide), opacity .25s, visibility .25s; }
    .ask:hover { background: var(--green); }
    .chat-open .ask { opacity: 0; visibility: hidden; transform: translateY(12px); }
    .chat { position: fixed; z-index: 21; right: 20px; bottom: 20px; width: 400px; height: min(620px, calc(100dvh - 40px)); display: flex; flex-direction: column; background: var(--paper); border-top: 3px solid var(--red); box-shadow: 0 0 0 1px var(--line), 0 24px 60px rgb(27 25 22 / .25); transform-origin: right bottom; transition: transform .5s var(--glide), opacity .25s, visibility .25s; }
    html:not(.chat-open) .chat { opacity: 0; visibility: hidden; transform: translateY(32px) scale(.96); }
    /* Become visible at once, so the cursor can go straight in */
    .chat-open .chat, html:not(.chat-open) .ask { transition: transform .5s var(--glide), opacity .25s, background .2s; }
    .chat-top { display: flex; align-items: center; justify-content: space-between; padding: 10px 8px 10px 20px; border-bottom: 1px solid var(--line); }
    .chat-top h2 { font-size: 18px; font-weight: 600; letter-spacing: -.01em; line-height: 1.3; }
    .chat-close { width: 44px; height: 44px; border: 0; background: none; color: inherit; cursor: pointer; display: grid; place-items: center; }
    .chat-close:hover { color: var(--red); }
    .chat-log { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 20px; font-size: 16px; line-height: 1.45; }
    .chat-log > * + * { margin-top: 20px; }
    .chat-me { width: fit-content; max-width: 85%; margin-left: auto; padding: 8px 14px; border-radius: 18px; background: var(--ink); color: var(--paper); overflow-wrap: anywhere; }
    .chat-bot { animation: chat-in .5s var(--glide); }
    @keyframes chat-in { from { opacity: 0; transform: translateY(14px); } }
    .chat-bot > * + * { margin-top: 10px; }
    .chat-bot .soft { color: var(--soft); font-size: 15px; }
    .chat-dishes { list-style: none; }
    .chat-dishes li { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--line); }
    .chat-dishes li:first-child { border-top: 1px solid var(--line); }
    .chat-dishes img { width: 56px; height: 56px; object-fit: cover; flex: none; }
    .chat-dishes b, .chat-combo b { display: block; font-weight: 600; line-height: 1.3; }
    .chat-dishes span { color: var(--soft); font-size: 15px; }
    .chat-dishes .chat-note { display: block; }
    .chat-dishes .tag { color: #B92A1B; }
    .chat-big { width: 100%; height: 190px; object-fit: cover; }
    .chat-combo div { display: flex; margin-bottom: 8px; }
    .chat-combo img { flex: 1 1 0; width: 0; height: 110px; object-fit: cover; }
    .chat-combo + .chat-combo { margin-top: 18px; }
    .chat-chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .chat-chips > * { display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border: 0; border-radius: 99px; background: none; box-shadow: inset 0 0 0 1px #A9A69B; color: inherit; font: inherit; font-size: 15px; font-weight: 600; text-decoration: none; cursor: pointer; transition: box-shadow .2s, background .2s; }
    .chat-chips > *:hover { box-shadow: inset 0 0 0 1px var(--ink); }
    .chat-chips > a { background: var(--ink); color: var(--paper); box-shadow: none; }
    .chat-chips > a:hover { background: var(--green); box-shadow: none; }
    .chat-form { display: flex; gap: 8px; padding: 12px; border-top: 1px solid var(--line); }
    .chat-form input { flex: 1; min-height: 48px; padding: 0 16px; border: 1px solid #A9A69B; border-radius: 99px; background: #fff; color: var(--ink); font: inherit; font-size: 16px; }
    .chat-form input::placeholder { color: var(--soft); opacity: 1; }
    .chat-form button { min-height: 48px; padding: 0 20px; border: 0; border-radius: 99px; background: var(--ink); color: var(--paper); font: inherit; font-size: 16px; font-weight: 600; cursor: pointer; }
    .chat-form button:hover { background: var(--green); }
    footer { padding-bottom: calc(96px + env(safe-area-inset-bottom)); }
    @media (max-width: 760px) { .chat { left: 0; right: 0; bottom: var(--keys, 0px); width: auto; height: min(640px, calc(var(--tall, 100dvh) - 24px)); } .chat-form { padding-bottom: calc(12px + env(safe-area-inset-bottom)); } }
    @media (prefers-reduced-motion: reduce) { .ask, .chat, .chat-bot { transition: none !important; animation: none !important; } }
    @media print { .ask, .chat { display: none; } }`;

  const make = (tag, props = {}, ...kids) => { const el = Object.assign(document.createElement(tag), props); el.append(...kids.filter(k => k != null)); return el; };
  document.head.append(make("style", { textContent: css }));

  const root = document.documentElement;
  const openBtn = make("button", { className: "ask", type: "button", textContent: "Ask us" });
  openBtn.setAttribute("aria-expanded", "false"); openBtn.setAttribute("aria-controls", "chat");
  const shut = make("button", { className: "chat-close", type: "button" });
  shut.setAttribute("aria-label", "Close");
  shut.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" stroke-width="2"/></svg>';
  const log = make("div", { className: "chat-log", tabIndex: 0 });
  log.setAttribute("role", "log"); log.setAttribute("aria-label", "Answers");
  const input = make("input", { type: "text", placeholder: "Try “beef noodles”", maxLength: 200, autocomplete: "off", enterKeyHint: "send" });
  input.setAttribute("aria-label", "Your question");
  const form = make("form", { className: "chat-form" }, input, make("button", { type: "submit", textContent: "Ask" }));
  const panel = make("section", { className: "chat", id: "chat" }, make("div", { className: "chat-top" }, make("h2", { id: "chat-title", textContent: "Ask Chatterbox" }), shut), log, form);
  panel.setAttribute("role", "dialog"); panel.setAttribute("aria-labelledby", "chat-title");
  document.body.append(openBtn, panel);

  const photo = (name, cls = "") => make("img", { src: `images/${name}.jpg`, alt: "", className: cls });
  const row = i => {
    const info = make("span", { textContent: `${i.label}` });
    if (has(i, "spicy")) info.append(" · ", make("span", { className: "tag", textContent: "Spicy" }));
    if (has(i, "pick")) info.append(" · Chef’s pick");
    const zh = make("span", { textContent: i.zh, lang: "zh" });
    return make("li", {}, i.photo ? photo(i.photo) : null, make("div", {}, make("b", { textContent: i.name }), zh, make("br"), info, i.note ? make("span", { className: "chat-note", textContent: i.note }) : null));
  };

  const dishList = (found, one) => {
    const ul = make("ul", { className: "chat-dishes" }), rest = found.length > 7 ? found.slice(6) : [];
    ul.append(...(rest.length ? found.slice(0, 6) : found).map(i => row(one ? { ...i, photo: "" } : i)));
    if (!rest.length) return [ul];
    const more = make("button", { type: "button", textContent: `Show ${rest.length} more` });
    const wrap = make("div", { className: "chat-chips" }, more);
    more.onclick = () => { const added = rest.map(i => row(i)); ul.append(...added); wrap.remove(); added[0].tabIndex = -1; added[0].focus({ preventScroll: true }); };
    return [ul, wrap];
  };

  const show = r => {
    const box = make("div", { className: "chat-bot" }, make("p", { textContent: r.text }));
    if (r.more) box.append(make("p", { textContent: r.more }));
    if (r.items && r.items.length) {
      const one = r.items.length === 1 && r.items[0].photo;
      if (one) box.append(photo(one, "chat-big"));
      box.append(...dishList(r.items, one));
      if (r.extra) box.append(make("p", { textContent: r.extra }));
      if (r.then) box.append(make("p", { textContent: r.then.text }), ...dishList(r.then.items));
      if (r.warn) box.append(make("p", { textContent: r.warn }));
      // Reuse the origin story already on the page
      const src = r.story && one && document.querySelector(`.grid img[src="images/${one}.jpg"]`);
      if (src) box.append(make("p", { textContent: src.parentElement.querySelector(".fact").textContent }));
      if (r.foot) box.append(make("p", { className: "soft", textContent: r.foot }));
    }
    if (r.combos) {
      if (r.comboText) box.append(make("p", { textContent: r.comboText }));
      r.combos.forEach(c => box.append(make("div", { className: "chat-combo" }, make("div", {}, ...c.photos.map(p => photo(p))), make("b", { textContent: c.name }), make("span", { textContent: c.order }))));
    }
    if (r.links && r.links.length) box.append(make("div", { className: "chat-chips" }, ...r.links.map(l => make("a", { href: l.href, textContent: l.text, ...(!l.href.startsWith("http") ? {} : { target: "_blank", rel: "noopener" }) }))));
    if (r.chips) box.append(make("div", { className: "chat-chips" }, ...r.chips.map(c => make("button", { type: "button", textContent: c, onclick: () => ask(c) }))));
    log.append(box);
    return box;
  };

  const ask = text => {
    const mine = make("p", { className: "chat-me", textContent: text });
    log.append(mine);
    show(answer(text));
    // Keep the question at the top so long answers read from the start
    log.scrollTop = mine.offsetTop - log.offsetTop - 16;
  };

  const toggle = open => {
    root.classList.toggle("chat-open", open);
    openBtn.setAttribute("aria-expanded", open);
    if (open) {
      if (!log.childElementCount) show({ text: "Hello! Ask about our menu, opening hours or how to find us.", chips: START });
      // On phones, don't throw the keyboard up straight away
      (matchMedia("(hover: none), (max-width: 760px)").matches ? shut : input).focus({ preventScroll: true });
    } else openBtn.focus({ preventScroll: true });
  };
  openBtn.onclick = () => toggle(true);
  shut.onclick = () => toggle(false);
  addEventListener("keydown", e => { if (e.key === "Escape" && root.classList.contains("chat-open")) toggle(false); });
  form.onsubmit = e => { e.preventDefault(); const q = input.value.trim(); if (q) { input.value = ""; ask(q); } };

  // Keep the chat above the phone keyboard
  const vv = window.visualViewport;
  if (vv) {
    const fit = () => { panel.style.setProperty("--keys", Math.max(0, innerHeight - vv.height - vv.offsetTop) + "px"); panel.style.setProperty("--tall", vv.height + "px"); };
    vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); fit();
  }

  window.chatterbox = { answer, openNow };
})();
