// Chatterbox HK quick answers.
// Runs entirely in the visitor's browser: no AI, no key, no cost, nothing sent anywhere.
(() => {
  // ---------- EDIT HERE: café details ----------
  const CAFE = {
    phone: "011-2800 8833",
    tel: "tel:+601128008833",
    address: "1st Floor, 1 Jalan Telawi 1, Bangsar, 59100 KL",
    map: "https://www.google.com/maps/search/?api=1&query=Chatterbox+HK+1+Jalan+Telawi+1+Bangsar+Kuala+Lumpur",
    instagram: "https://www.instagram.com/chatterbox_malaysia/",
    review: "https://g.page/r/Cd-R9iiczRi1EAE/review",
    opens: 10 * 60 + 30, // 10:30 AM, in minutes
    closes: 22 * 60,     // 10:00 PM
    charges: "Prices are before 16% SST and service charge."
  };

  // ---------- EDIT HERE: the menu ----------
  // One dish per line: English | Chinese | price | tags | photo (optional)
  // Drinks sold hot and iced have two prices: hot/iced ("-" means not available).
  // Tags: spicy, pick (chef's pick), veg (marked vegetarian on the menu)
  const MENU = {
    "Starters": `
      Crispy Ham & Cheese Rolls, three pieces|火腿芝士卷|14.50|pick
      Golden Fried Wontons, six pieces|炸云吞|14.50
      Braised Pork Belly Bao, three pieces|东坡肉刈包|20.50
      Spiced Crispy Chicken Wings|香辣炸鸡翼|21.50|spicy`,
    "Claypots": `
      Curry Fish Head Claypot|咖喱鱼头煲|66.80|pick spicy|curry-fish-head
      Sizzling Claypot Chicken, Ginger & Shallots|啫啫滑鸡煲|32.50|pick|jay-jay-chicken
      Crispy Pork Jowl|香煎猪爽肉|36.50|pick
      Slow-Braised Beef Brisket with Daikon|萝卜牛腩煲|34.50||ox-brisket
      Curried Garden Vegetable Claypot|咖喱杂菜煲|25.50|pick spicy
      Aubergine Claypot, Minced Pork & Salted Fish|鱼香茄子煲|22.50|spicy`,
    "From the wok": `
      King Prawns in XO Sauce|XO酱爆大虾|38.50|spicy|xo-prawn
      Fish Fillet with Ginger & Scallion|姜葱斑片|34.50|spicy
      Sweet & Sour Fish Fillet|糖醋斑片|34.50
      Golden Salted Egg Squid|黄金鲜鱿|36.50|pick|salted-egg-squid
      Salt & Pepper Squid|椒盐鲜鱿|34.50|spicy
      Butter & Salted Egg Chicken|奶皇鸡球|28.50|spicy
      Sweet & Sour Chicken|糖醋鸡球|28.50
      Crispy Sweet & Sour Pork|香脆咕噜肉|30.50||sweet-sour-pork
      Pork Chop in Thai Chilli Sauce|泰式猪扒|30.50|spicy
      Wok-Seared Beef with Ginger & Scallion|葱爆牛肉|29.50`,
    "Greens": `
      Green Beans with Garlic & Dried Shrimp|蒜香虾米炒四季豆|25.50|pick
      Seasonal Greens, Wok-Tossed|时日炒蔬菜|22.50`,
    "Rice": `
      XO Seafood Fried Rice|XO酱海鲜炒饭|26.50|pick spicy
      Yangzhou Fried Rice|扬州炒饭|20.50||yang-zhou-fried-rice
      Salted Fish & Diced Chicken Fried Rice|咸鱼鸡粒炒饭|20.50
      Beef Fried Rice|生炒牛肉饭|20.50
      Fu Yung Omelette on Fried Rice|芙蓉蛋饭|20.50
      Luncheon Meat Fried Rice|午餐肉炒饭|20.50
      Lotus Root Pork Patty with Rice|煎莲藕肉饼饭|25.50|pick
      Pork Chop in House Sauce, Rice & Fried Egg|柳汁猪扒饭|25.50||pork-chop-rice
      Baked Cheese Rice, Pork or Chicken Chop|芝士烧汁焗猪扒/鸡扒饭|25.50|pick|cheese-baked-rice
      Claypot Steamed Rice, Chicken & Shiitake|原盅冬菇滑雞蒸飯|25.50
      Claypot Steamed Rice, Minced Pork & Cuttlefish|原盅土鱿肉餅蒸飯|25.50|pick`,
    "Noodles": `
      Baked Cheese Spaghetti with Pork Ragù|芝士肉酱焗意粉|25.50
      Wok-Fried Spaghetti with Pork Chop|猪扒炒意粉|20.50
      Wok-Fried Spaghetti with Pork Chop & Tomato|猪扒番茄炒意粉|20.50
      Singapore Curry Rice Vermicelli|星洲炒米粉|20.50|spicy|singapore-vermicelli
      Braised Yi Mein, Vegetarian|公主炆伊面|20.50|veg
      Beef Hor Fun in Silky Egg Gravy|姜葱牛肉滑蛋河|22.50|pick
      Chatterbox Wok-Fried Beef Hor Fun|士啡干炒牛河|22.50|pick|beef-hor-fun
      Seafood Hor Fun in Silky Egg Gravy|海鲜滑旦河粉|26.50
      Nissin Noodle Soup, Luncheon Meat & Fried Egg|餐肉蛋一丁面|20.50
      Hot & Sour Rice Noodle Soup with Pork Chop|猪扒酸辣米线|22.50
      Hot & Sour Rice Noodle Soup with Chicken Wing|鸡翼酸辣米线|22.50
      Hot & Sour Rice Noodle Soup with Crispy Pork Jowl|脆香猪爽肉酸辣米线|26.50|pick
      Hot & Sour Rice Noodle Soup with Braised Beef Brisket|牛腩酸辣米线|29.50|pick|hot-sour-noodles`,
    "Bread & toast": `
      Toasted Bun with Butter & Condensed Milk|奶油猪仔包|10.50|pick|condensed-milk-bun
      Sandwich, one filling (two for RM 14.50)|三文治|12.50
      Hong Kong French Toast|鮮牛油西多士|12.50||french-toast
      Tuna Thick Toast|吞拿鱼厚多士|14.50
      Club Sandwich|公司三文治|16.50|pick
      Macanese Pork Chop Bun|澳门猪扒包|16.50|pick|pork-chop-bun`,
    "Desserts": `
      Osmanthus Jelly|桂花糕|11.80
      House Sweet Soup of the Day|是日私房糖水|11.80
      Red Bean Ice with Milk|天津紅豆冰|11.80||red-bean-ice
      Red Bean & Grass Jelly Ice|紅豆凉粉冰|11.80
      Yuenyeung Red Bean Ice|鴛鴦紅豆冰|11.80`,
    "Drinks": `
      Hong Kong Milk Tea|港式奶茶|8.50/9.00|pick|milk-tea-hot
      Coffee with Milk|咖啡|8.50/9.00
      Iced Lemon Coffee|凍檸啡|-/9.00
      Yuenyeung, Coffee & Tea|鴛鴦|8.50/9.00|pick
      Milo|美祿|8.50/9.00
      Honey Lemon|檸檬香蜜|8.50/9.00
      Coke with Salted Plum|咸梅可樂|-/9.50
      7Up with Salted Plum|咸梅七喜|-/9.50
      Lemon Water|檸檬水|4.50/5.00
      Lemon Tea|檸檬茶|8.50/9.00
      Fresh Milk|鮮奶|6.00/6.50
      7Up, Coke or 100 Plus|七喜/可樂/100号|-/6.50
      Mineral Water|礦泉水|-/3.00
      Chinese Tea|中國茶|4.00/4.50
      Still Water|清水|0.50/1.00
      Fresh Watermelon Juice|鮮榨西瓜汁|-/11.80
      Fresh Orange Juice|鮮榨柳橙汁|-/11.80
      Iced Milk Tea with Grass Jelly|奶茶凉粉冰|-/10.80
      Blackcurrant Lemon Soda|黑加侖蘇打檸檬冰|-/10.80|pick
      Grapefruit Lemon Soda|柚子蘇打檸檬冰|-/10.80
      Kumquat & Salted Plum Tea|金桔梅子茶|-/10.80|pick
      Thai Pandan Coconut Shake|泰国香椰冰沙|-/10.80
      Kedondong & Asam Boi Slush|沙梨酸梅冰沙|-/10.80`,
    "Add-ons": `
      Steamed Rice|白饭|3.00
      Extra Fried Egg|荷包蛋|3.00
      Extra Rice or Noodles|加饭或加面底|6.00
      Takeaway Box|外卖盒|0.50`
  };

  // ---------- EDIT HERE: combos ----------
  const COMBOS = [
    ["Afternoon tea", "Macanese Pork Chop Bun + Iced Hong Kong Milk Tea", ["pork-chop-bun", "milk-tea-iced"]],
    ["Sweet tooth", "Hong Kong French Toast + Hong Kong Milk Tea", ["french-toast", "milk-tea-hot"]],
    ["Spice and ice", "Hot & Sour Rice Noodle Soup with Braised Beef Brisket + Red Bean Ice with Milk", ["hot-sour-noodles", "red-bean-ice"]],
    ["Table to share", "Curry Fish Head Claypot + Crispy Sweet & Sour Pork + Golden Salted Egg Squid", ["curry-fish-head", "sweet-sour-pork", "salted-egg-squid"]]
  ];
  // ---------- End of the parts you'd normally edit ----------

  const items = Object.entries(MENU).flatMap(([cat, text]) => text.trim().split("\n").map(line => {
    const [name, zh, price, tags = "", photo = ""] = line.trim().split("|");
    const [hot, iced] = price.split("/");
    const prices = [hot, iced].filter(p => p && p !== "-").map(Number);
    const label = !iced ? `RM ${hot}` : hot === "-" ? `RM ${iced}` : `Hot RM ${hot} · Iced RM ${iced}`;
    return { cat, name, zh, label, low: Math.min(...prices), tags: tags.split(" "), photo, hot: !!iced && hot !== "-", iced: !!iced };
  }));
  const has = (item, tag) => item.tags.includes(tag);
  const dishes = items.filter(i => i.cat !== "Add-ons");

  // ---------- Understanding the question ----------
  const SAME = { kway: "hor", kuey: "hor", koay: "hor", kueh: "hor", teow: "fun", tiao: "fun", hefen: "hor", eggplant: "aubergine", brinjal: "aubergine", prawn: "prawn", shrimp: "prawn", udang: "prawn", curried: "curry", kari: "curry", ayam: "chicken", babi: "pork", ikan: "fish", sotong: "squid", calamari: "squid", veggie: "vegetable", yinyang: "yuenyeung", yuanyang: "yuenyeung", yuanyeung: "yuenyeung", mee: "noodle", pasta: "spaghetti", coca: "coke", cola: "coke", sprite: "7up", ribena: "blackcurrant", yangchow: "yangzhou", bihun: "vermicelli", beehoon: "vermicelli", teh: "tea", kopi: "coffee", susu: "milk", spam: "luncheon", cheesy: "cheese", macau: "macanese", bao: "bao", lala: "lala" };
  const SKIP = new Set("a an the and or of with in on to for is are do does did you your we i me my us it its that this have has got any some can could would want like get give show tell about what whats which how much many price cost rm one two three six piece filling please there here serve sell menu dish food eat drink best good great nice day house chatterbox extra under below less than not no so very really something anything made eating try order recommend recommendation suggest time plus still from be if at by just also more iced hot cold warm cheap".split(" "));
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
    ["Noodles", /\b(noodles?|mee|mein|pasta)\b|粉麵|粉面|^(麵|面)$/],
    ["Bread & toast", /\b(bread|toasts?|buns?|sandwich(es)?|breakfast)\b|麵包|面包/],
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

  const call = { text: `Call ${CAFE.phone}`, href: CAFE.tel };
  const insta = { text: "Instagram", href: CAFE.instagram };
  const START = ["Are you open now?", "What’s good here?", "Something spicy", "Where are you?", "See the menu"];

  const list = (text, found, chips) => ({ text, items: found, foot: CAFE.charges, chips });
  const combo = n => { const [name, order, photos] = COMBOS[n]; return { name, order, photos }; };

  const TOPICS = [
    // Food safety comes first: never guess
    [/allerg|intoleran|gluten|celiac|coeliac|lactose|peanuts?\b|\bnuts?\b|\bmsg\b|ingredient|alahan|\bcontains?\b|\b(does|do) (?!you|u |ya |they|we|i |(the|this|your) (cafe|shop|place|restaurant))[a-z].* (have|has|use)\b|(pork|egg|milk|dairy|beef|shrimp|fish|meat|alcohol|lard) in (the|it|that|this|your)\b|過敏|过敏/, () => ({ text: "Please ask our staff about allergies and ingredients before you order. I only know dish names, so I can’t promise what’s in them.", links: [call] })],
    [/\b(halal|muslim)\b|清真/, () => ({ text: "Our menu includes pork dishes. For anything about halal, please ask our staff.", links: [call] })],
    [/vegetarian|vegan|plant[- ]based|meat[- ]?(free|less)|素/, () => ({ ...list("One dish is marked vegetarian on our menu. Our staff can tell you what’s in the others, including for vegans.", dishes.filter(i => has(i, "veg"))), links: [call] })],
    [/\b(no|without|dont eat|cant eat|cannot eat|avoid|free of) (any )?(pork|beef|egg|eggs|seafood|shellfish|prawns?|shrimps?|fish|chicken|meat|dairy|milk|garlic|onions?|cheese)\b|\b(pork|egg|dairy|beef)[- ]free\b|不吃|不要/, () => ({ text: "Sauces and stocks can have things I don’t know about, so please check that one with our staff.", links: [call] })],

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
    [/\breviews?\b/, () => ({ text: "Enjoyed your meal? We’d love a Google review.", links: [{ text: "Leave a review", href: CAFE.review }] })],
    [/\b(sst|tax|service charge)\b/, () => ({ text: "Menu prices are before 16% SST and service charge, which are added to the bill." })],
    [/\b(are you (an? )?(ai|bot|robot|human|real)|chatgpt|who are you)\b/, () => ({ text: "I’m a simple helper, not an AI or a person. I look up our menu and opening hours.", chips: START })]
  ];

  const answer = raw => {
    const t = plain(raw).trim(), pool = dishes;
    for (const [test, reply] of TOPICS) if (test.test(t)) return reply(t);

    if (/\b(plain|white|steamed) rice\b(?!.*(chicken|pork|claypot))/.test(t)) return list("Here it is:", items.filter(i => i.name === "Steamed Rice"));

    const budget = /\bcheap(est|er)?\b/.test(t) ? [0, 15] : t.match(/(?:under|below|less than|max|within|bawah)\s*(?:rm|myr)?\s*(\d+(?:\.\d+)?)/) || t.match(/(?:rm|myr)\s*(\d+(?:\.\d+)?)\s*(?:or less|and below|max|budget)/);
    const mild = /\b(not|non|no|isnt|without|less|tak)[- ]*(too |so |very |that )?(spicy|spice|chilli|pedas)\b|\bmild\b|不辣/.test(t);
    const spicy = !mild && /\b(spicy|spice|chilli|pedas)\b|辣/.test(t) && !/酸辣/.test(t);
    const cat = CATS.filter(c => c[1].test(t)).map(c => c[0]);
    const filters = [];
    if (budget) filters.push(i => i.low <= +budget[1]);
    if (mild) filters.push(i => !has(i, "spicy"));
    if (spicy) filters.push(i => has(i, "spicy"));
    const fit = pool.filter(i => filters.every(f => f(i)));

    if (/\b(surprise|random|decide for me|you (pick|choose)|anything)\b/.test(t) && !filters.length && !cat.length) {
      const picks = pool.filter(i => i.photo), one = picks[Math.floor(Math.random() * picks.length)];
      return { text: "How about this?", items: [one], foot: CAFE.charges, chips: ["Surprise me", "See the menu"] };
    }

    if (filters.length) {
      // "Is the fish head spicy?" is about one dish, so answer yes or no
      const about = spicy && /^(is|are|how)\b/.test(t) ? findDishes(raw.replace(/spic[ye]|chilli/gi, " "), pool) : [];
      if (about.length === 1) return list(has(about[0], "spicy") ? "Yes, it’s marked spicy on our menu." : "It isn’t marked spicy on our menu.", about);
      const named = findDishes(raw.replace(/spic[ye]|chilli|pedas|辣|rm|\d+/gi, " "), fit);
      let found = cat.length ? fit.filter(i => cat.includes(i.cat)) : named.length ? named : fit;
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
    if (/\b(combos?|sets?|pair\w*|goes? with|go well)\b/.test(t)) return { text: "These go well together:", combos: COMBOS.map((c, n) => combo(n)) };
    if (/\b(whats good|what is good|recommend\w*|suggest\w*|popular|best ?sellers?|favou?rites?|must[- ]try|chefs? picks?|special(s|ty|ties)?|what should i|sedap|hungry)\b|推薦|推荐|招牌/.test(t) || (/\b(best|good)\b/.test(t) && (cat.length || !words(raw).some(known)))) {
      const pick = cat.length ? pool.filter(i => cat.includes(i.cat) && has(i, "pick")) : [];
      if (pick.length) return list("Our chef’s picks:", pick);
      return { text: "First time? Start with one of these:", combos: [combo(0), combo(2), combo(3)], chips: ["Chef’s picks: noodles", "Chef’s picks: rice", "Surprise me"] };
    }

    if (/\bmenu\b|菜單|菜单/.test(t) && !cat.length) return { text: "What are you in the mood for?", chips: Object.keys(MENU).filter(c => c !== "Add-ons") };

    // A plain category ("Noodles", "any desserts?") shows that section; anything more specific is a dish search
    const specific = words(raw).map(known).filter(Boolean).filter(w => !cat.some(c => CATS.find(x => x[0] === c)[1].test(w)));
    if (cat.length && !specific.length) {
      const all = pool.filter(i => cat.includes(i.cat));
      const temp = /\b(hot|warm|panas)\b/.test(t) ? "hot" : /\b(iced?|cold|sejuk)\b/.test(t) ? "iced" : null;
      return list(`${cat.join(", ")}:`, temp ? all.filter(i => i[temp]) : all, ["See the menu", "Are you open now?"]);
    }
    if (cat.includes("Drinks") && /\b(hot|warm|iced?|cold)\b/.test(t)) return list("Drinks:", pool.filter(i => i.cat === "Drinks" && (/\b(hot|warm)\b/.test(t) ? i.hot : i.iced)));
    if (/\bseafood\b|海鮮|海鲜/.test(t) && specific.length < 2) return list("Our seafood dishes:", pool.filter(i => /fish|prawn|squid|seafood|cuttlefish|shrimp|tuna/i.test(i.name)));

    // "Beef noodles" means beef within the noodles section, hor fun included
    let found = cat.length ? findDishes(specific.join(" "), pool.filter(i => cat.includes(i.cat))) : [];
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
    return make("li", {}, i.photo ? photo(i.photo) : null, make("div", {}, make("b", { textContent: i.name }), zh, make("br"), info));
  };

  const show = r => {
    const box = make("div", { className: "chat-bot" }, make("p", { textContent: r.text }));
    if (r.more) box.append(make("p", { textContent: r.more }));
    if (r.items && r.items.length) {
      const one = r.items.length === 1 && r.items[0].photo;
      if (one) box.append(photo(one, "chat-big"));
      const ul = make("ul", { className: "chat-dishes" }), LIMIT = 6, rest = r.items.slice(LIMIT + 1).length ? r.items.slice(LIMIT) : [];
      ul.append(...(rest.length ? r.items.slice(0, LIMIT) : r.items).map(i => row(one ? { ...i, photo: "" } : i)));
      box.append(ul);
      if (rest.length) {
        const more = make("button", { type: "button", textContent: `Show ${rest.length} more` });
        const wrap = make("div", { className: "chat-chips" }, more);
        more.onclick = () => { const added = rest.map(row); ul.append(...added); wrap.remove(); added[0].tabIndex = -1; added[0].focus({ preventScroll: true }); };
        box.append(wrap);
      }
      // Reuse the origin story already on the page
      const src = r.story && one && document.querySelector(`.grid img[src="images/${one}.jpg"]`);
      if (src) box.append(make("p", { textContent: src.parentElement.querySelector(".fact").textContent }));
      if (r.foot) box.append(make("p", { className: "soft", textContent: r.foot }));
    }
    if (r.combos) {
      if (r.comboText) box.append(make("p", { textContent: r.comboText }));
      r.combos.forEach(c => box.append(make("div", { className: "chat-combo" }, make("div", {}, ...c.photos.map(p => photo(p))), make("b", { textContent: c.name }), make("span", { textContent: c.order }))));
    }
    if (r.links && r.links.length) box.append(make("div", { className: "chat-chips" }, ...r.links.map(l => make("a", { href: l.href, textContent: l.text, ...(l.href.startsWith("tel") ? {} : { target: "_blank", rel: "noopener" }) }))));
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
