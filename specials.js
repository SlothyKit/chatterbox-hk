// WEEKLY SPECIALS: this is the only file to edit each week.
//
// 1. Write the dates in "week".
// 2. Add one dish per line between the two ` marks, like this:
//      Dish name | Chinese name | Price | Short description | photo.jpg
//    Leave a part empty if you don't need it, but keep the | marks.
//    Put the photo in the images folder first.
// 3. To clear the page, delete the lines between the ` marks.

const SPECIALS = {
  week: "", // for example: "4 to 10 January"
  dishes: `
  `
};

// ---------- Nothing to edit below here ----------
(() => {
  const rows = SPECIALS.dishes.split("\n").map(l => l.trim()).filter(Boolean);
  const week = document.getElementById("week"), list = document.getElementById("specials");
  week.textContent = rows.length ? SPECIALS.week : "Coming soon.";
  const add = (to, tag, text, props = {}) => { if (text) to.append(Object.assign(document.createElement(tag), { textContent: text }, props)); };
  rows.forEach(line => {
    const [name, zh, price, about, photo] = line.split("|").map(x => x.trim());
    const li = document.createElement("li");
    if (photo) li.append(Object.assign(document.createElement("img"), { src: "images/" + photo, alt: "" }));
    add(li, "h2", name); add(li, "p", zh, { lang: "zh" }); add(li, "p", about);
    add(li, "p", price && (/^rm/i.test(price) ? price : "RM " + price), { className: "cost" });
    list.append(li);
  });
  list.hidden = !rows.length;
})();
