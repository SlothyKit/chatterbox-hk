// Chatterbox HK menu. The menu page and the chat both read this file, so change a dish or price once, here.
window.CHATTERBOX = {
  cafe: {
    phone: "011-2800 8833",
    tel: "tel:+601128008833",
    address: "1st Floor, 1 Jalan Telawi 1, Bangsar, 59100 KL",
    map: "https://www.google.com/maps/search/?api=1&query=Chatterbox+HK+1+Jalan+Telawi+1+Bangsar+Kuala+Lumpur",
    instagram: "https://www.instagram.com/chatterbox_malaysia/",
    review: "https://g.page/r/Cd-R9iiczRi1EAE/review",
    opens: 10 * 60 + 30, // 10:30 AM, in minutes
    closes: 22 * 60,     // 10:00 PM
    charges: "Prices are before 16% SST and service charge."
  },

  // One dish per line:
  //   number | English | Chinese | price | labels | what's in it | photo | small note
  // Price: drinks sold hot and iced have two, hot/iced ("-" means not available).
  // Labels: spicy, pick (chef's pick), vegetarian. "noodles" or "desserts" also lists it there in the chat.
  // What's in it: pork beef chicken fish seafood egg veg. Add ? if it may have meat we haven't confirmed.
  //   The chat uses this for "no meat", "no pork" and "with veggies". A dish with ? is never suggested as meat-free.
  // A line starting with # is a small heading: # English | Chinese | note
  menu: [
    { name: "Starters", zh: "小食", photo: "pork-belly-bao", items: `
      2|Crispy Ham & Cheese Rolls, three pieces|火腿芝士卷|14.50|pick|pork
      3|Golden Fried Wontons, six pieces|炸云吞|14.50||?
      4|Braised Pork Belly Bao, three pieces|东坡肉刈包|20.50||pork|pork-belly-bao
      5|Spiced Crispy Chicken Wings|香辣炸鸡翼|21.50|spicy|chicken` },
    { name: "Claypots", zh: "煲仔 · 招牌", photo: "jay-jay-chicken", items: `
      11|Curry Fish Head Claypot|咖喱鱼头煲|66.80|pick spicy|fish veg|curry-fish-head
      21|Sizzling Claypot Chicken, Ginger & Shallots|啫啫滑鸡煲|32.50|pick|chicken|jay-jay-chicken
      33|Crispy Pork Jowl|香煎猪爽肉|36.50|pick|pork
      36|Slow-Braised Beef Brisket with Daikon|萝卜牛腩煲|34.50||beef veg|ox-brisket
      42|Curried Garden Vegetable Claypot|咖喱杂菜煲|25.50|pick spicy|veg
      47|Aubergine Claypot, Minced Pork & Salted Fish|鱼香茄子煲|22.50|spicy|pork fish veg` },
    { name: "From the wok", zh: "小炒", photo: "sweet-sour-pork", items: `
      12|King Prawns in XO Sauce|XO酱爆大虾|38.50|spicy|seafood veg ?|xo-prawn
      13|Fish Fillet with Ginger & Scallion|姜葱斑片|34.50|spicy|fish
      14|Sweet & Sour Fish Fillet|糖醋斑片|34.50||fish
      15|Golden Salted Egg Squid|黄金鲜鱿|36.50|pick|seafood egg|salted-egg-squid
      16|Salt & Pepper Squid|椒盐鲜鱿|34.50|spicy|seafood
      23|Butter & Salted Egg Chicken|奶皇鸡球|28.50|spicy|chicken egg
      24|Sweet & Sour Chicken|糖醋鸡球|28.50||chicken
      31|Crispy Sweet & Sour Pork|香脆咕噜肉|30.50||pork veg|sweet-sour-pork
      32|Pork Chop in Thai Chilli Sauce|泰式猪扒|30.50|spicy|pork
      34|Wok-Seared Beef with Ginger & Scallion|葱爆牛肉|29.50||beef` },
    { name: "Greens", zh: "蔬菜", items: `
      41|Green Beans with Garlic & Dried Shrimp|蒜香虾米炒四季豆|25.50|pick|seafood veg
      43|Seasonal Greens, Wok-Tossed|时日炒蔬菜|22.50||veg||Choi sum, kai lan, yau mak or kangkung` },
    { name: "Rice", zh: "飯", photo: "yang-zhou-fried-rice", items: `
      # Fried rice|炒飯
      51|XO Seafood Fried Rice|XO酱海鲜炒饭|26.50|pick spicy|seafood ?
      53|Yangzhou Fried Rice|扬州炒饭|20.50||pork seafood egg veg|yang-zhou-fried-rice
      54|Salted Fish & Diced Chicken Fried Rice|咸鱼鸡粒炒饭|20.50||fish chicken
      55|Beef Fried Rice|生炒牛肉饭|20.50||beef
      56|Fu Yung Omelette on Fried Rice|芙蓉蛋饭(炒饭底)|20.50||egg ?
      58|Luncheon Meat Fried Rice|午餐肉炒饭|20.50||pork
      # Rice plates|碟頭飯
      52|Lotus Root Pork Patty with Rice|煎莲藕肉饼饭|25.50|pick|pork veg
      57|Pork Chop in House Sauce, Rice & Fried Egg|柳汁猪扒饭|25.50||pork egg veg|pork-chop-rice
      # Baked|焗飯|15–20 minutes
      81|Baked Cheese Spaghetti with Pork Ragù|芝士肉酱焗意粉|25.50|noodles|pork
      82|Baked Cheese Rice, Pork or Chicken Chop|芝士烧汁焗猪扒/鸡扒饭|25.50|pick|pork chicken|cheese-baked-rice
      # Claypot steamed rice|原盅蒸飯|15–20 minutes
      83|Claypot Steamed Rice, Chicken & Shiitake|原盅冬菇滑雞蒸飯|25.50||chicken veg
      84|Claypot Steamed Rice, Minced Pork & Cuttlefish|原盅土鱿肉餅蒸飯|25.50|pick|pork seafood` },
    { name: "Noodles", zh: "粉麵", photo: "beef-hor-fun", items: `
      # Wok & braised|粉麵
      61|Wok-Fried Spaghetti with Pork Chop|猪扒炒意粉|20.50||pork
      62|Wok-Fried Spaghetti with Pork Chop & Tomato|猪扒番茄炒意粉|20.50||pork veg
      65|Singapore Curry Rice Vermicelli|星洲炒米粉|20.50|spicy|pork seafood veg|singapore-vermicelli
      66|Braised Yi Mein, Vegetarian|公主炆伊面|20.50|vegetarian|veg
      67|Beef Hor Fun in Silky Egg Gravy|姜葱牛肉滑蛋河|22.50|pick|beef egg||Also with chicken, pork or dory fish
      69|Chatterbox Wok-Fried Beef Hor Fun|士啡干炒牛河|22.50|pick|beef veg|beef-hor-fun
      71|Seafood Hor Fun in Silky Egg Gravy|海鲜滑旦河粉|26.50||seafood egg
      73|Nissin Noodle Soup, Luncheon Meat & Fried Egg|餐肉蛋一丁面(汤)|20.50||pork egg
      # Hot & sour rice noodle soup|酸辣米線
      74|Hot & Sour Rice Noodle Soup with Pork Chop|猪扒酸辣米线|22.50||pork
      75|Hot & Sour Rice Noodle Soup with Chicken Wing|鸡翼酸辣米线|22.50||chicken
      76|Hot & Sour Rice Noodle Soup with Crispy Pork Jowl|脆香猪爽肉酸辣米线|26.50|pick|pork
      77|Hot & Sour Rice Noodle Soup with Braised Beef Brisket|牛腩酸辣米线|29.50|pick|beef veg|hot-sour-noodles` },
    { name: "Bread & toast", zh: "麵包", photo: "french-toast", items: `
      91|Toasted Bun with Butter & Condensed Milk|奶油猪仔包|10.50|pick||condensed-milk-bun
      92|Sandwich, one filling|三文治|12.50||?||Egg, luncheon meat, ham or cheese. Two fillings, RM 14.50
      93|Hong Kong French Toast|鮮牛油西多士|12.50||egg|french-toast
      94|Tuna Thick Toast|吞拿鱼厚多士|14.50||fish
      95|Club Sandwich|公司三文治|16.50|pick|?
      96|Macau Pork Chop Bun|澳门猪扒包|16.50|pick|pork|pork-chop-bun` },
    { name: "Desserts", zh: "甜品", photo: "sweet-soup", items: `
      701|Osmanthus Jelly|桂花糕|11.80||?
      702|House Sweet Soup of the Day|是日私房糖水|11.80||?|sweet-soup` },
    { name: "Drinks", zh: "冷熱飲", photo: "milk-tea-iced", items: `
      # Hot & cold|冷熱飲
      301|Hong Kong Milk Tea|港式奶茶|8.50/9.00|pick||milk-tea-hot
      302|Coffee with Milk|咖啡|8.50/9.00
      303|Iced Lemon Coffee|凍檸啡|-/9.00
      304|Yuenyeung, Coffee & Tea|鴛鴦|8.50/9.00|pick
      305|Milo|美祿|8.50/9.00
      306|Honey Lemon|檸檬香蜜|8.50/9.00
      309|Coke with Salted Plum|咸梅可樂|-/9.50
      310|7Up with Salted Plum|咸梅七喜|-/9.50
      403|Lemon Water|檸檬水|4.50/5.00
      404|Lemon Tea|檸檬茶|8.50/9.00
      405|Fresh Milk|鮮奶|6.00/6.50
      406|7Up, Coke or 100 Plus|七喜/可樂/100号|-/6.50
      407|Mineral Water|礦泉水|-/3.00
      408|Chinese Tea|中國茶|4.00/4.50
      409|Still Water|清水|0.50/1.00
      # Iced & blended|冰沙
      611|Red Bean Ice with Milk|天津紅豆冰|11.80|desserts||red-bean-ice
      612|Red Bean & Grass Jelly Ice|紅豆凉粉冰|11.80|desserts
      613|Yuenyeung Red Bean Ice|鴛鴦紅豆冰|11.80|desserts
      614|Fresh Watermelon Juice|鮮榨西瓜汁|11.80
      615|Fresh Orange Juice|鮮榨柳橙汁|11.80
      620|Iced Milk Tea with Grass Jelly|奶茶凉粉冰|10.80
      621|Blackcurrant Lemon Soda|黑加侖蘇打檸檬冰|10.80|pick
      622|Grapefruit Lemon Soda|柚子蘇打檸檬冰|10.80
      624|Kumquat & Salted Plum Tea|金桔梅子茶|10.80|pick
      625|Thai Pandan Coconut Shake|泰国香椰冰沙|10.80
      626|Kedondong & Asam Boi Slush|沙梨酸梅冰沙|10.80` },
    { name: "To add", zh: "加配", items: `
      900|Steamed Rice|白饭|3.00
      901|Fried Egg|荷包蛋|3.00||egg
      902|Ham or Sausage|火腿一片/香肠一条|2.50||pork
      903|Nissin Noodles|一丁面|6.00
      904|Pork or Chicken Chop|猪扒或鸡扒|9.00||pork chicken
      905|Extra Rice or Noodles|加饭或加面底|6.00
      906|Lotus Root Pork Patty|莲藕肉饼一块|10.00||pork
      907|Luncheon Meat|午餐肉一片|3.50||pork
      908|Takeaway Box|外卖盒一只|0.50` }
  ],

  // Combos the chat suggests: name | dishes | photos
  combos: [
    ["Afternoon tea", "Macau Pork Chop Bun + Iced Hong Kong Milk Tea", ["pork-chop-bun", "milk-tea-iced"]],
    ["Sweet tooth", "Hong Kong French Toast + Hong Kong Milk Tea", ["french-toast", "milk-tea-hot"]],
    ["Spice and ice", "Hot & Sour Rice Noodle Soup with Braised Beef Brisket + Red Bean Ice with Milk", ["hot-sour-noodles", "red-bean-ice"]],
    ["Table to share", "Curry Fish Head Claypot + Crispy Sweet & Sour Pork + Golden Salted Egg Squid", ["curry-fish-head", "sweet-sour-pork", "salted-egg-squid"]]
  ]
};

// Turn the lines above into dishes
window.CHATTERBOX.sections = window.CHATTERBOX.menu.map(s => ({
  ...s,
  rows: s.items.trim().split("\n").map(line => {
    line = line.trim();
    if (line[0] === "#") { const [name, zh, note = ""] = line.slice(1).trim().split("|"); return { heading: name, zh, note }; }
    const [no, name, zh, price, tags = "", inside = "", photo = "", note = ""] = line.split("|");
    const [hot, iced] = price.split("/");
    return { no, name, zh, hot, iced, tags: tags.split(" ").filter(Boolean), inside: inside.split(" ").filter(Boolean), photo, note, cat: s.name };
  })
}));
