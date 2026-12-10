// ==========================================
// PE-CA – TELJES ALKALMAZÁS
// Inventory + Select mód + méret- és márkaszűrő
// + Horgásznaptár
// ==========================================

const $ = id => document.getElementById(id);

const STORAGE = {
  inventory: "peca_inventory",
  shopping: "peca_shopping",
  rods: "peca_rods",
  assemblies: "peca_assemblies",
  fishing: "peca_fishing"
};

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let inventory = read(STORAGE.inventory);
let shopping = read(STORAGE.shopping);
let rods = read(STORAGE.rods);
let assemblies = read(STORAGE.assemblies);
let fishingRecords = read(STORAGE.fishing);

let selectedProduct = null;
let editingRodId = null;
let selectedHotspot = null;
let previousCategoryPage = "homePage";

let historyStack = ["homePage"];
let historyIndex = 0;

// Horgásznaptár változók
let calendarDate = new Date();
let pendingFishingRecord = null;

// ==========================================
// KATEGÓRIÁK
// ==========================================

const feederCategories = [
  "Kosár",
  "Horgok",
  "Csalitüske",
  "Zsinórok",
  "Végszerelék",
  "Csalik",
  "Etetőanyagok",
  "Egyéb"
];

const spinningCategories = [
  "Gumihalak",
  "Horgok",
  "Zsinórok",
  "Woblerek",
  "Előkék",
  "Egyéb"
];

const feederSubcategories = {
  "Zsinórok": [
    "Főzsinór – Fonott",
    "Főzsinór – Monofil",
    "Előkezsinór – Fonott",
    "Előkezsinór – Monofil"
  ],
  "Horgok": [
    "6-os",
    "8-as",
    "10-es",
    "12-es",
    "14-es",
    "Szakállas",
    "Szakáll nélküli"
  ],
  "Csalitüske": [
    "Rövid",
    "Közepes",
    "Hosszú"
  ],
  "Végszerelék": [
    "Forgókapocs",
    "Forgó",
    "Gumigyöngy",
    "Gumiharang",
    "Stopper"
  ],
  "Kosár": [
    "Method S",
    "Method M",
    "Feeder S",
    "Feeder M"
  ],
  "Csalik": [
    "Wafter",
    "Pop-Up",
    "Gumikukorica"
  ],
  "Etetőanyagok": [
    "Por",
    "Pellet",
    "Magok"
  ],
  "Egyéb": ["Egyéb"]
};

const spinningSubcategories = {
  "Zsinórok": [
    "Fonott",
    "Fluorokarbon",
    "Titán"
  ],
  "Horgok": [
    "Jigfej",
    "Offset",
    "Súlyozott offset"
  ],
  "Végszerelék": [
    "Forgókapocs",
    "Forgó",
    "Roppantócső"
  ],
  "Gumihalak": [
    "Berkley",
    "Reiva",
    "Fox"
  ],
  "Woblerek": [
    "Woblerek"
  ],
  "Előkék": [
    "Fluorokarbon",
    "Titán",
    "Egyéb"
  ],
  "Egyéb": ["Egyéb"]
};

// ==========================================
// TERMÉKADATOK
// ==========================================

const products = [

  // BERKLEY GUMIHALAK

  {
    id:"b1",
    name:"Cullshad 15cm fehér",
    brand:"Berkley",
    size:"15 cm",
    category:"Gumihalak",
    subcategory:"Berkley",
    image:"Cullshad 15cm feher.png",
    description:"Berkley PowerBait Cullshad 15cm 3pcs Pearl White gumihal",
    url:"https://jadabo.com/berkley-powerbait-cullshad-15cm-3pcs-pearl-white-gumihal-p115191"
  },
  {
    id:"b2",
    name:"Cullshad 12,5cm lime",
    brand:"Berkley",
    size:"12,5 cm",
    category:"Gumihalak",
    subcategory:"Berkley",
    image:"Cullshad 15cm lime.png",
    description:"Berkley PowerBait Cullshad 12.5cm 4pcs Lime Chartreuse gumihal",
    url:"https://jadabo.com/berkley-powerbait-cullshad-125cm-4pcs-lime-chartreuse-gumihal-p115184"
  },
  {
    id:"b3",
    name:"Cullshad 12,5cm fehér",
    brand:"Berkley",
    size:"12,5 cm",
    category:"Gumihalak",
    subcategory:"Berkley",
    image:"Cullshad 15cm feher.png",
    description:"Berkley PowerBait Cullshad 12.5cm 4pcs Pearl White gumihal",
    url:"https://jadabo.com/berkley-powerbait-cullshad-125cm-4pcs-pearl-white-gumihal-p115185"
  },
  {
    id:"b4",
    name:"Cullshad 15cm lime",
    brand:"Berkley",
    size:"15 cm",
    category:"Gumihalak",
    subcategory:"Berkley",
    image:"Cullshad 15cm lime.png",
    description:"Berkley PowerBait Cullshad 15cm 3pcs Lime Chartreuse gumihal",
    url:"https://jadabo.com/berkley-powerbait-cullshad-15cm-3pcs-lime-chartreuse-gumihal-p115190"
  },
  {
    id:"b5",
    name:"Cullshad 15cm narancs",
    brand:"Berkley",
    size:"15 cm",
    category:"Gumihalak",
    subcategory:"Berkley",
    image:"Cullshad 15cm narancs.png",
    description:"Berkley PowerBait Cullshad 15cm 3pcs Atomic Chicken gumihal",
    url:"https://jadabo.com/berkley-powerbait-cullshad-15cm-3pcs-atomic-chicken-gumihal-p115189"
  },
  {
    id:"b6",
    name:"Cullshad 15cm koszos víz válogatás",
    brand:"Berkley",
    size:"15 cm",
    category:"Gumihalak",
    subcategory:"Berkley",
    image:"Cullshad 15cm dark.png",
    description:"Berkley PowerBait Cullshad 15cm 3pcs Mixpack Darkwater gumihal",
    url:"https://jadabo.com/berkley-powerbait-cullshad-15cm-3pcs-mixpack-darkwater-gumihal-p115233"
  },
  {
    id:"b7",
    name:"Cullshad 15cm tiszta víz válogatás",
    brand:"Berkley",
    size:"15 cm",
    category:"Gumihalak",
    subcategory:"Berkley",
    image:"Cullshad 15cm clear.png",
    description:"Berkley PowerBait Cullshad 15cm 3pcs Mixpack Clearwater gumihal",
    url:"https://jadabo.com/berkley-powerbait-cullshad-15cm-3pcs-mixpack-clearwater-gumihal-p115231"
  },
  {
    id:"b8",
    name:"Cullshad 12,5cm koszos víz válogatás",
    brand:"Berkley",
    size:"12,5 cm",
    category:"Gumihalak",
    subcategory:"Berkley",
    image:"Cullshad 15cm dark.png",
    description:"Berkley PowerBait Cullshad 12.5cm 4pcs Mixpack Darkwater gumihal",
    url:"https://jadabo.com/berkley-powerbait-cullshad-125cm-4pcs-mixpack-darkwater-gumihal-p115232"
  },
  {
    id:"b9",
    name:"Cullshad 12,5cm tiszta víz válogatás",
    brand:"Berkley",
    size:"12,5 cm",
    category:"Gumihalak",
    subcategory:"Berkley",
    image:"Cullshad 15cm clear.png",
    description:"Berkley PowerBait Cullshad 12.5cm 4pcs Mixpack Clearwater gumihal",
    url:"https://jadabo.com/berkley-powerbait-cullshad-125cm-4pcs-mixpack-clearwater-gumihal-p115199"
  },

  // REIVA – 10 CM

  {
    id:"r1",
    name:"REIVA 10CM WATERMELON",
    brand:"Reiva",
    size:"10 cm",
    category:"Gumihalak",
    subcategory:"Reiva",
    image:"reiva lime.png",
    description:"REIVA FLAT MINNOW SHAD WATERMELON",
    url:"https://www.walterland.net/termek/reiva-flat-minnow-shad-10cm-watermelon"
  },
  {
    id:"r2",
    name:"REIVA 10CM FEHÉR-FEKETE-PIROS",
    brand:"Reiva",
    size:"10 cm",
    category:"Gumihalak",
    subcategory:"Reiva",
    image:"reiva fp.png",
    description:"REIVA FLAT MINNOW SHAD FEHÉR-FEKETE-PIROS",
    url:"https://www.walterland.net/termek/reiva-flat-minnow-shad-10cm-feher-fekete-piros"
  },
  {
    id:"r3",
    name:"REIVA 10CM FEHÉR",
    brand:"Reiva",
    size:"10 cm",
    category:"Gumihalak",
    subcategory:"Reiva",
    image:"reiva f.png",
    description:"REIVA FLAT MINNOW SHAD PEARL DOT",
    url:"https://www.walterland.net/termek/reiva-flat-minnow-shad-10cm-pearl-dot"
  },

  // REIVA – 12,5 CM

  {
    id:"r4",
    name:"REIVA 12,5CM LEMON TIGER",
    brand:"Reiva",
    size:"12,5 cm",
    category:"Gumihalak",
    subcategory:"Reiva",
    image:"reiva lime.png",
    description:"REIVA FLAT MINNOW SHAD WATERMELON",
    url:"https://www.walterland.net/termek/reiva-zander-flash-shad-125-cm-lemon-tiger"
  },
  {
    id:"r5",
    name:"REIVA 12,5CM FEHÉR-FEKETE-PIROS",
    brand:"Reiva",
    size:"12,5 cm",
    category:"Gumihalak",
    subcategory:"Reiva",
    image:"reiva fp.png",
    description:"REIVA FLAT MINNOW SHAD FEHÉR-FEKETE-PIROS",
    url:"https://www.walterland.net/termek/reiva-flat-minnow-shad-125cm-3db-cs-feher-fekete-piros"
  },
  {
    id:"r6",
    name:"REIVA 12,5CM FEHÉR",
    brand:"Reiva",
    size:"12,5 cm",
    category:"Gumihalak",
    subcategory:"Reiva",
    image:"reiva f.png",
    description:"REIVA FLAT MINNOW SHAD PEARL DOT",
    url:"https://www.walterland.net/termek/reiva-flat-minnow-shad-125cm-pearl-dot"
  },

  // REIVA – 14 CM

  {
    id:"r7",
    name:"REIVA 14CM WATERMELON",
    brand:"Reiva",
    size:"14 cm",
    category:"Gumihalak",
    subcategory:"Reiva",
    image:"reiva lime.png",
    description:"REIVA FLAT MINNOW SHAD WATERMELON",
    url:"https://www.walterland.net/termek/reiva-flat-minnow-shad-14cm-watermelon"
  },
  {
    id:"r8",
    name:"REIVA 14CM FEHÉR-FEKETE-PIROS",
    brand:"Reiva",
    size:"14 cm",
    category:"Gumihalak",
    subcategory:"Reiva",
    image:"reiva fp.png",
    description:"REIVA FLAT MINNOW SHAD FEHÉR-FEKETE-PIROS",
    url:"https://www.walterland.net/termek/reiva-flat-minnow-shad-14cm-uv-roach"
  },
  {
    id:"r9",
    name:"REIVA 15CM FEHÉR",
    brand:"Reiva",
    size:"15 cm",
    category:"Gumihalak",
    subcategory:"Reiva",
    image:"reiva fe.png",
    description:"REIVA FLAT MINNOW SHAD PEARL DOT",
    url:"https://www.walterland.net/termek/reiva-zander-flash-shad-15-cm-feher"
  },

  // ZSINÓROK

  {
    id:"z1",
    fishingStyle:"Feeder",
    name:"8X-es fonott zsinór 0.16",
    brand:"Daiwa",
    category:"Zsinórok",
    subcategory:"Főzsinór – Fonott",
    image:"fonottdaiwa.png",
    description:"Daiwa J-Braid X8 Dark Green 0.16mm",
    url:"https://jadabo.com/daiwa-j-braid-x8-dark-green-016mm-900kg-150m-p37378"
  },
  {
    id:"z2",
    fishingStyle:"Feeder",
    name:"Shimano Kairiki 8+",
    brand:"Shimano",
    category:"Zsinórok",
    subcategory:"Főzsinór – Fonott",
    image:"fonottshimano.png",
    description:"Shimano Kairiki 8+ 150m Mantis Green 0.16mm",
    url:"https://www.halcatraz.hu/webaruhaz/zsinorok/fonott/shimano-fonott-zsinor/34209/shimano-kairiki-8-150m-mantis-green-0-16mm-shimano-kairiki-fonott-pergeto-zsinor-0-16mm"
  },

  // JIGFEJEK

  {
    id:"j1",
    fishingStyle:"Pergetés",
    name:"Reiva jigfej 5 gramm 4/0",
    brand:"Reiva",
    category:"Horgok",
    subcategory:"Jigfej",
    image:"jigfej.png",
    description:"Reiva Jigfej 5 gramm – Méret: 4/0",
    url:"https://www.halcatraz.hu/webaruhaz/horgok/jigfej-twisterfej/28921/reiva-jigfej-5-gramm-meret-4-0-reiva-ultra-sharp-jig-head"
  },
  {
    id:"j2",
    fishingStyle:"Pergetés",
    name:"Reiva jigfej 7 gramm 5/0",
    brand:"Reiva",
    category:"Horgok",
    subcategory:"Jigfej",
    image:"jigfej.png",
    description:"Reiva Jigfej 7 gramm – Méret: 5/0",
    url:"https://www.halcatraz.hu/webaruhaz/horgok/jigfej-twisterfej/28946/reiva-jigfej-7-gramm-meret-5-0-reiva-ultra-sharp-jig-head"
  },
  {
    id:"j3",
    fishingStyle:"Pergetés",
    name:"Reiva jigfej 10 gramm 5/0",
    brand:"Reiva",
    category:"Horgok",
    subcategory:"Jigfej",
    image:"jigfej.png",
    description:"Reiva Jigfej 10 gramm – Méret: 5/0",
    url:"https://www.halcatraz.hu/webaruhaz/horgok/jigfej-twisterfej/28947/reiva-jigfej-10-gramm-meret-5-0-reiva-ultra-sharp-jig-head"
  },
  {
    id:"j4",
    fishingStyle:"Pergetés",
    name:"Reiva jigfej 5 gramm 6/0",
    brand:"Reiva",
    category:"Horgok",
    subcategory:"Jigfej",
    image:"jigfej.png",
    description:"Reiva Jigfej 5 gramm – Méret: 6/0",
    url:"https://www.halcatraz.hu/webaruhaz/horgok/jigfej-twisterfej/28953/reiva-jigfej-5-gramm-meret-6-0-reiva-ultra-sharp-jig-head"
  },
  {
    id:"j5",
    fishingStyle:"Pergetés",
    name:"Reiva jigfej 7 gramm 6/0",
    brand:"Reiva",
    category:"Horgok",
    subcategory:"Jigfej",
    image:"jigfej.png",
    description:"Reiva Jigfej 7 gramm – Méret: 6/0",
    url:"https://www.halcatraz.hu/webaruhaz/horgok/jigfej-twisterfej/28954/reiva-jigfej-7-gramm-meret-6-0-reiva-jigfej"
  },
  {
    id:"j6",
    fishingStyle:"Pergetés",
    name:"Reiva X-Force 10g Jig Head",
    brand:"Reiva",
    category:"Horgok",
    subcategory:"Jigfej",
    image:"jigfej.png",
    description:"Reiva X-Force 10g Jig Head – 6/0",
    url:"https://www.halcatraz.hu/webaruhaz/horgok/jigfej-twisterfej/42569/reiva-x-force-10g-jig-head-6-0-reiva-jigfej"
  }
];

// ==========================================
// NAVIGÁCIÓ
// ==========================================

function showPage(id, addHistory = true) {
  document.querySelectorAll(".page").forEach(page =>
    page.classList.remove("active")
  );

  const target = $(id);
  if (!target) return;

  target.classList.add("active");

  if (addHistory) {
    historyStack = historyStack.slice(0, historyIndex + 1);
    historyStack.push(id);
    historyIndex = historyStack.length - 1;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () =>
    showPage(button.dataset.page)
  );
});

$("navHome").addEventListener("click", () =>
  showPage("homePage")
);

$("navBack").addEventListener("click", () => {
  if (historyIndex > 0) {
    historyIndex--;
    showPage(historyStack[historyIndex], false);
  } else {
    showPage("homePage");
  }
});

$("navForward").addEventListener("click", () => {
  if (historyIndex < historyStack.length - 1) {
    historyIndex++;
    showPage(historyStack[historyIndex], false);
  }
});

// ==========================================
// KATEGÓRIÁK MEGJELENÍTÉSE
// ==========================================

function renderCategories(
  containerId,
  categories,
  subcategories,
  pageId
) {
  const container = $(containerId);
  container.innerHTML = "";

  categories.forEach(category => {
    const button = document.createElement("button");
    button.className = "category-tile";
    button.innerHTML = `<strong>${escapeHTML(category)}</strong>`;

    button.addEventListener("click", () => {
      previousCategoryPage = pageId;
      showCategoryProducts(
        category,
        subcategories[category] || []
      );
    });

    container.appendChild(button);
  });
}

renderCategories(
  "feederCategories",
  feederCategories,
  feederSubcategories,
  "feederPage"
);

renderCategories(
  "spinningCategories",
  spinningCategories,
  spinningSubcategories,
  "spinningPage"
);

// ==========================================
// HTML-BIZTONSÁG
// ==========================================

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// ==========================================
// TERMÉKKATEGÓRIA ÉS SZŰRŐK
// ==========================================

function showCategoryProducts(category, subcategories) {
  $("productsTitle").textContent = category;
  showPage("productsPage");

  const filters = $("filterArea");
  filters.innerHTML = "";

  const search = document.createElement("input");
  search.type = "search";
  search.placeholder = "Keresés a termékek között...";
  filters.appendChild(search);

  const fishingStyle = previousCategoryPage === "feederPage"
    ? "Feeder"
    : previousCategoryPage === "spinningPage"
      ? "Pergetés"
      : "";

  const availableProducts = products.filter(product => {
    if (product.category !== category) return false;
    if (fishingStyle && product.fishingStyle && product.fishingStyle !== fishingStyle) {
      return false;
    }
    return true;
  });

  let subSelect = null;
  if (subcategories.length && category !== "Horgok" && category !== "Gumihalak") {
    subSelect = document.createElement("select");
    subSelect.innerHTML =
      `<option value="">Minden alkategória</option>` +
      subcategories.map(value =>
        `<option value="${escapeHTML(value)}">${escapeHTML(value)}</option>`
      ).join("");
    filters.appendChild(subSelect);
  }

  let activeFilterTab = category === "Horgok" ? "type" : "brand";
  const selectedTypes = new Set();
  const selectedHookSizes = new Set();
  const selectedBrands = new Set();
  const selectedFishSizes = new Set();

  const filterTabs = document.createElement("div");
  filterTabs.className = "filter-tabs";

  const filterOptions = document.createElement("div");
  filterOptions.className = "filter-options";

  function getHookSize(product) {
    const source = `${product.name || ""} ${product.description || ""}`;
    const matches = [...source.matchAll(/(?:^|\s)(\d+\s*\/\s*\d+|\d+\s*g(?:ramm)?)(?=\s|$|[,–-])/gi)];
    return matches.map(match => match[1].replace(/\s/g, ""));
  }

  function getValues(field, extraGetter = null) {
    const values = new Set();
    availableProducts.forEach(product => {
      if (extraGetter) {
        extraGetter(product).forEach(value => values.add(value));
      } else if (product[field]) {
        values.add(product[field]);
      }
    });
    return [...values].sort((a, b) => a.localeCompare(b, "hu", {numeric:true}));
  }

  function createTabButton(label, key) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-tab${activeFilterTab === key ? " active" : ""}`;
    button.textContent = label;
    button.addEventListener("click", () => {
      activeFilterTab = key;
      renderFilterTabs();
      renderFilterOptions();
    });
    return button;
  }

  function renderFilterTabs() {
    filterTabs.innerHTML = "";
    if (category === "Horgok") {
      filterTabs.append(
        createTabButton("Típus", "type"),
        createTabButton("Méret", "hookSize")
      );
    } else if (category === "Gumihalak") {
      filterTabs.append(
        createTabButton("Márka", "brand"),
        createTabButton("Méret", "fishSize")
      );
    }
  }

  function renderFilterOptions() {
    filterOptions.innerHTML = "";
    let values = [];
    let selected = null;

    if (category === "Horgok" && activeFilterTab === "type") {
      values = getValues("subcategory");
      selected = selectedTypes;
    } else if (category === "Horgok" && activeFilterTab === "hookSize") {
      values = getValues(null, product => getHookSize(product));
      selected = selectedHookSizes;
    } else if (category === "Gumihalak" && activeFilterTab === "brand") {
      values = getValues("brand");
      selected = selectedBrands;
    } else if (category === "Gumihalak" && activeFilterTab === "fishSize") {
      values = getValues("size");
      selected = selectedFishSizes;
    }

    if (!values.length) {
      filterOptions.innerHTML = `<span class="filter-empty">Ehhez a szűrőhöz még nincs választható adat.</span>`;
      return;
    }

    values.forEach(value => {
      const label = document.createElement("label");
      label.className = "filter-option";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = selected.has(value);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) selected.add(value);
        else selected.delete(value);
        update();
      });

      const text = document.createElement("span");
      text.textContent = value;
      label.append(checkbox, text);
      filterOptions.appendChild(label);
    });

    const clearButton = document.createElement("button");
    clearButton.type = "button";
    clearButton.className = "filter-clear";
    clearButton.textContent = "Szűrő törlése";
    clearButton.addEventListener("click", () => {
      selected.clear();
      renderFilterOptions();
      update();
    });
    filterOptions.appendChild(clearButton);
  }

  if (category === "Horgok" || category === "Gumihalak") {
    filters.append(filterTabs, filterOptions);
    renderFilterTabs();
    renderFilterOptions();
  }

  function update() {
    const term = search.value.toLocaleLowerCase("hu");
    const sub = subSelect?.value || "";

    let list = [...availableProducts];

    if (sub) list = list.filter(product => product.subcategory === sub);

    if (category === "Horgok") {
      if (selectedTypes.size) {
        list = list.filter(product => selectedTypes.has(product.subcategory));
      }
      if (selectedHookSizes.size) {
        list = list.filter(product =>
          getHookSize(product).some(size => selectedHookSizes.has(size))
        );
      }
    }

    if (category === "Gumihalak") {
      if (selectedBrands.size) {
        list = list.filter(product => selectedBrands.has(product.brand));
      }
      if (selectedFishSizes.size) {
        list = list.filter(product => selectedFishSizes.has(product.size));
      }
    }

    if (term) {
      list = list.filter(product =>
        `${product.name} ${product.description || ""} ${product.brand || ""} ${product.size || ""}`
          .toLocaleLowerCase("hu")
          .includes(term)
      );
    }

    renderProductCards($("productList"), list, "catalog");
  }

  search.addEventListener("input", update);
  subSelect?.addEventListener("change", update);
  update();
}

$("productsBack").addEventListener("click", () =>
  showPage(previousCategoryPage)
);

// ==========================================
// IKONOK
// ==========================================

const backpackIcon = `
<svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M5 8.5 7 5h10l2 3.5v11H5z"/>
  <path d="M5 8.5h14M9 5l1 3.5M15 5l-1 3.5M9 12h6"/>
</svg>`;

const trashIcon = `
<svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/>
</svg>`;

const noteIcon = `
<svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M6 3.5h9l4 4v13H6z"/>
  <path d="M15 3.5v4h4M9 12h7M9 15.5h7"/>
</svg>`;

// ==========================================
// TERMÉKKÁRTYÁK
// ==========================================

function renderProductCards(container, list, mode) {
  container.innerHTML = "";

  if (!list.length) {
    container.innerHTML =
      `<div class="empty-state">Itt még nincsenek termékek.</div>`;
    return;
  }

  list.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = product.image
      ? `<img src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
          onerror="this.style.display='none'">`
      : "";

    if (mode === "catalog") {
      card.innerHTML = `
        ${image}
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description || "")}</p>
        ${product.size
          ? `<p><b>Méret:</b> ${escapeHTML(product.size)}</p>`
          : ""}
        <div class="card-actions catalog-actions">
          ${product.url
            ? `<button class="icon-button"
                title="Termék megnyitása"
                data-action="link">↗</button>`
            : ""}
          <button class="inventory-add-button"
            title="Hozzáadás az Inventoryhoz"
            data-action="inventory">
            ${backpackIcon}
          </button>
        </div>`;

      card.querySelector('[data-action="inventory"]')
        .addEventListener("click", () =>
          openQuantity(product)
        );

      card.querySelector('[data-action="link"]')
        ?.addEventListener("click", () =>
          window.open(product.url, "_blank")
        );
    }

    if (mode === "inventory") {
      const item = inventory.find(x =>
        x.id === product.id
      );

      const quantity = item?.quantity || 0;

      card.innerHTML = `
        ${image}
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description || "")}</p>
        ${product.size
          ? `<p><b>Méret:</b> ${escapeHTML(product.size)}</p>`
          : ""}
        <div class="card-actions">
          <button class="icon-button note"
            title="Bevásárlólistához adás">
            ${noteIcon}
          </button>
          <button class="icon-button"
            title="Darabszám csökkentése">−</button>
          <span class="quantity ${quantity === 1 ? "low" : ""}">
            ${quantity}
          </span>
          <button class="icon-button"
            title="Darabszám növelése">＋</button>
          <button class="icon-button danger trash-button"
            title="A teljes mennyiség törlése"
            aria-label="Teljes mennyiség törlése">${trashIcon}</button>
        </div>`;

      const buttons = card.querySelectorAll("button");

      buttons[0].addEventListener("click", () =>
        addToShopping(product)
      );

      buttons[1].addEventListener("click", () =>
        changeQuantity(product.id, -1)
      );

      buttons[2].addEventListener("click", () =>
        changeQuantity(product.id, 1)
      );

      buttons[3].addEventListener("click", () =>
        deleteInventoryItem(product.id)
      );
    }

    if (mode === "shopping") {
      card.innerHTML = `
        ${image}
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description || "")}</p>
        <div class="card-actions">
          <button class="icon-button danger"
            title="Eltávolítás">✕</button>
        </div>`;

      card.querySelector("button").addEventListener("click", () => {
        card.classList.add("pop-out");

        setTimeout(() => {
          shopping = shopping.filter(x =>
            x.id !== product.id
          );

          save(STORAGE.shopping, shopping);
          renderShopping();
        }, 240);
      });
    }

    container.appendChild(card);
  });
}

// ==========================================
// INVENTORY
// ==========================================

let activeQuantityId = null;

function openQuantity(id) {
  activeQuantityId = id;

  const item = inventory.find(entry => entry.id === id);
  if (!item) return;

  const quantityInput = document.getElementById("quantityInput");
  const quantityModal = document.getElementById("quantityModal");

  if (quantityInput) {
    quantityInput.value = item.quantity || 1;
  }

  if (quantityModal) {
    quantityModal.showModal();
  }
}

const quantityForm = document.getElementById("quantityForm");

if (quantityForm) {
  quantityForm.addEventListener("submit", event => {
    event.preventDefault();

    if (activeQuantityId === null) return;

    const quantityInput = document.getElementById("quantityInput");
    const quantity = Math.max(1, Number(quantityInput?.value) || 1);

    const item = inventory.find(entry => entry.id === activeQuantityId);

    if (item) {
      item.quantity = quantity;
      save(STORAGE.inventory, inventory);
      renderInventory();
    }

    document.getElementById("quantityModal")?.close();
    activeQuantityId = null;
  });
}

function changeQuantity(id, amount) {
  const item = inventory.find(entry => entry.id === id);
  if (!item) return;

  item.quantity = Math.max(1, (Number(item.quantity) || 1) + amount);

  save(STORAGE.inventory, inventory);
  renderInventory();
}

function deleteInventoryItem(id) {
  const item = inventory.find(entry => entry.id === id);
  if (!item) return;

  if (!confirm(`Biztosan törlöd a következő terméket: ${item.name}?`)) {
    return;
  }

  inventory = inventory.filter(entry => entry.id !== id);

  save(STORAGE.inventory, inventory);
  renderInventory();
}

function addToShopping(id) {
  const item = inventory.find(entry => entry.id === id);
  if (!item) return;

  const existing = shopping.find(entry => entry.name === item.name);

  if (existing) {
    existing.quantity = (Number(existing.quantity) || 1) + 1;
  } else {
    shopping.push({
      id: Date.now(),
      name: item.name,
      quantity: 1,
      category: item.category || ""
    });
  }

  save(STORAGE.shopping, shopping);
  renderShopping();

  const button = document.querySelector(
    `[data-shopping-id="${id}"]`
  );

  if (button) {
    button.classList.add("active");
    setTimeout(() => button.classList.remove("active"), 500);
  }
}

function renderInventory() {
  const container = document.getElementById("inventoryList");
  if (!container) return;

  if (!inventory.length) {
    container.innerHTML = `
      <div class="empty-state">
        <p>Még nincs termék a leltárban.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = inventory.map(item => `
    <div class="product-card inventory-card">
      <div class="product-info">
        <h3>${escapeHTML(item.name || "")}</h3>
        <p>${escapeHTML(item.category || "")}</p>
      </div>

      <div class="card-actions">
        <button
          class="icon-button"
          type="button"
          data-action="shopping"
          data-id="${item.id}"
          aria-label="Hozzáadás a bevásárlólistához"
          title="Bevásárlólistához adás"
        >📝</button>

        <button
          class="icon-button"
          type="button"
          data-action="decrease"
          data-id="${item.id}"
          aria-label="Mennyiség csökkentése"
        >−</button>

        <span class="quantity">${Number(item.quantity) || 1}</span>

        <button
          class="icon-button"
          type="button"
          data-action="increase"
          data-id="${item.id}"
          aria-label="Mennyiség növelése"
        >+</button>

        <button
          class="icon-button"
          type="button"
          data-action="delete"
          data-id="${item.id}"
          aria-label="Termék törlése"
        >🗑️</button>
      </div>
    </div>
  `).join("");

  container.querySelectorAll("button[data-action]").forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);

      switch (button.dataset.action) {
        case "shopping":
          addToShopping(id);
          break;
        case "decrease":
          changeQuantity(id, -1);
          break;
        case "increase":
          changeQuantity(id, 1);
          break;
        case "delete":
          deleteInventoryItem(id);
          break;
      }
    });
  });
}


// ==========================================
// SHOPPING LIST
// ==========================================

function renderShopping() {
  const container = document.getElementById("shoppingList");
  if (!container) return;

  if (!shopping.length) {
    container.innerHTML = `
      <div class="empty-state">
        <p>A bevásárlólista jelenleg üres.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = shopping.map(item => `
    <div class="shopping-item" data-id="${item.id}">
      <div class="shopping-item-info">
        <span>${escapeHTML(item.name || "")}</span>
        <small>${Number(item.quantity) || 1} db</small>
      </div>

      <button
        class="icon-button"
        type="button"
        data-remove-shopping="${item.id}"
        aria-label="Eltávolítás"
      >🗑️</button>
    </div>
  `).join("");

  container.querySelectorAll("[data-remove-shopping]").forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.removeShopping);

      shopping = shopping.filter(item => item.id !== id);
      save(STORAGE.shopping, shopping);
      renderShopping();
    });
  });
}


// ==========================================
// SELECT MÓD – GUMIHALAK ÉS HORGOK
// ==========================================

let selectedLure = null;
let selectedHook = null;

function updateSelectOptions() {
  const lureContainer = document.getElementById("lureOptions");
  const hookContainer = document.getElementById("hookOptions");

  if (!lureContainer || !hookContainer) return;

  const lures = products.filter(product =>
    product.category === "gumihal" ||
    product.category === "Gumihal"
  );

  const hooks = products.filter(product =>
    product.category === "jigfej" ||
    product.category === "Jigfej"
  );

  lureContainer.innerHTML = lures.map(item => `
    <button
      type="button"
      class="select-option ${selectedLure === item.id ? "selected" : ""}"
      data-lure-id="${item.id}"
    >
      ${escapeHTML(item.name)}
    </button>
  `).join("");

  hookContainer.innerHTML = hooks.map(item => `
    <button
      type="button"
      class="select-option ${selectedHook === item.id ? "selected" : ""}"
      data-hook-id="${item.id}"
    >
      ${escapeHTML(item.name)}
    </button>
  `).join("");

  lureContainer.querySelectorAll("[data-lure-id]").forEach(button => {
    button.addEventListener("click", () => {
      selectedLure = Number(button.dataset.lureId);
      updateSelectOptions();
    });
  });

  hookContainer.querySelectorAll("[data-hook-id]").forEach(button => {
    button.addEventListener("click", () => {
      selectedHook = Number(button.dataset.hookId);
      updateSelectOptions();
    });
  });
}

function saveAssembly() {
  if (!selectedLure || !selectedHook) {
    alert("Válassz ki egy gumihalat és egy horgot!");
    return;
  }

  const lure = products.find(item => item.id === selectedLure);
  const hook = products.find(item => item.id === selectedHook);

  if (!lure || !hook) return;

  assemblies.push({
    id: Date.now(),
    lureId: lure.id,
    lureName: lure.name,
    hookId: hook.id,
    hookName: hook.name,
    createdAt: new Date().toISOString()
  });

  save(STORAGE.assemblies, assemblies);

  selectedLure = null;
  selectedHook = null;

  updateSelectOptions();
  renderAssemblies();
}

function deleteAssembly(id) {
  assemblies = assemblies.filter(item => item.id !== id);
  save(STORAGE.assemblies, assemblies);
  renderAssemblies();
}

function renderAssemblies() {
  const container = document.getElementById("assembliesList");
  if (!container) return;

  if (!assemblies.length) {
    container.innerHTML = `
      <div class="empty-state">
        <p>Még nincs elmentett összeállítás.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = assemblies.map(item => `
    <div class="assembly-card">
      <div>
        <strong>${escapeHTML(item.lureName || "")}</strong>
        <span> + </span>
        <strong>${escapeHTML(item.hookName || "")}</strong>
      </div>

      <button
        class="icon-button"
        type="button"
        data-delete-assembly="${item.id}"
        aria-label="Összeállítás törlése"
      >🗑️</button>
    </div>
  `).join("");

  container.querySelectorAll("[data-delete-assembly]").forEach(button => {
    button.addEventListener("click", () => {
      deleteAssembly(Number(button.dataset.deleteAssembly));
    });
  });
}


// ==========================================
// LELTÁR ÉS BOTOK FÜLEK
// ==========================================

document.querySelectorAll("[data-inventory-tab]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-inventory-tab]").forEach(tab => {
      tab.classList.remove("active");
    });

    button.classList.add("active");

    document.querySelectorAll(".inventory-tab-content").forEach(panel => {
      panel.classList.remove("active");
    });

    const target = document.getElementById(button.dataset.inventoryTab);
    target?.classList.add("active");
  });
});


// ==========================================
// BOTOK
// ==========================================

let activeRodId = null;

function openRodModal(id = null) {
  activeRodId = id;

  const modal = document.getElementById("rodModal");
  const form = document.getElementById("rodForm");

  if (!modal || !form) return;

  form.reset();

  const rod = id === null
    ? null
    : rods.find(item => item.id === id);

  if (rod) {
    const name = document.getElementById("rodName");
    const length = document.getElementById("rodLength");
    const weight = document.getElementById("rodWeight");
    const description = document.getElementById("rodDescription");

    if (name) name.value = rod.name || "";
    if (length) length.value = rod.length || "";
    if (weight) weight.value = rod.weight || "";
    if (description) description.value = rod.description || "";
  }

  modal.showModal();
}

const rodForm = document.getElementById("rodForm");

if (rodForm) {
  rodForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("rodName")?.value.trim();
    const length = document.getElementById("rodLength")?.value.trim();
    const weight = document.getElementById("rodWeight")?.value.trim();
    const description = document.getElementById("rodDescription")?.value.trim();

    if (!name) {
      alert("Add meg a bot nevét!");
      return;
    }

    if (activeRodId !== null) {
      const rod = rods.find(item => item.id === activeRodId);

      if (rod) {
        rod.name = name;
        rod.length = length;
        rod.weight = weight;
        rod.description = description;
      }
    } else {
      rods.push({
        id: Date.now(),
        name,
        length,
        weight,
        description,
        photos: [],
        hotspots: []
      });
    }

    save(STORAGE.rods, rods);

    document.getElementById("rodModal")?.close();
    activeRodId = null;

    renderRods();
  });
}

function deleteRod(id) {
  const rod = rods.find(item => item.id === id);
  if (!rod) return;

  if (!confirm(`Biztosan törlöd ezt a botot: ${rod.name}?`)) {
    return;
  }

  rods = rods.filter(item => item.id !== id);
  save(STORAGE.rods, rods);
  renderRods();
}

function renderRods() {
  const container = document.getElementById("rodsList");
  if (!container) return;

  if (!rods.length) {
    container.innerHTML = `
      <div class="empty-state">
        <p>Még nincs hozzáadott horgászbot.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = rods.map(rod => `
    <div class="rod-card">
      <div class="rod-card-info">
        <h3>${escapeHTML(rod.name || "")}</h3>
        ${rod.length ? `<p>Hossz: ${escapeHTML(String(rod.length))}</p>` : ""}
        ${rod.weight ? `<p>Dobósúly: ${escapeHTML(String(rod.weight))}</p>` : ""}
        ${rod.description ? `<p>${escapeHTML(rod.description)}</p>` : ""}
      </div>

      <div class="card-actions">
        <button
          type="button"
          class="icon-button"
          data-edit-rod="${rod.id}"
          aria-label="Bot szerkesztése"
        >✏️</button>

        <button
          type="button"
          class="icon-button"
          data-delete-rod="${rod.id}"
          aria-label="Bot törlése"
        >🗑️</button>
      </div>
    </div>
  `).join("");

  container.querySelectorAll("[data-edit-rod]").forEach(button => {
    button.addEventListener("click", () => {
      openRodModal(Number(button.dataset.editRod));
    });
  });

  container.querySelectorAll("[data-delete-rod]").forEach(button => {
    button.addEventListener("click", () => {
      deleteRod(Number(button.dataset.deleteRod));
    });
  });
}


// ==========================================
// BOTOK – HOTSPOT ESEMÉNYEK
// ==========================================

document.addEventListener("click", event => {
  const hotspotButton = event.target.closest("[data-hotspot-action]");
  if (!hotspotButton) return;

  const action = hotspotButton.dataset.hotspotAction;
  const rodId = Number(hotspotButton.dataset.rodId);
  const hotspotId = Number(hotspotButton.dataset.hotspotId);

  const rod = rods.find(item => item.id === rodId);
  if (!rod) return;

  rod.hotspots = rod.hotspots || [];

  if (action === "delete") {
    rod.hotspots = rod.hotspots.filter(item => item.id !== hotspotId);
    save(STORAGE.rods, rods);
    renderRods();
  }
});


// ==========================================
// MODALOK BEZÁRÁSA
// ==========================================

document.querySelectorAll("dialog").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.close();
    }
  });
});

document.querySelectorAll("[data-close-modal]").forEach(button => {
  button.addEventListener("click", () => {
    const modal = button.closest("dialog");
    modal?.close();
  });
});

// ==========================================
// HORGÁSZNAPTÁR – SEGÉDFÜGGVÉNYEK
// ==========================================

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function saveFishingRecords() {
  save(STORAGE.fishing, fishingRecords);
}

function getFishingRecord(dateKey) {
  return fishingRecords.find(record => record.date === dateKey);
}

function formatFishingDate(dateKey) {
  const date = new Date(`${dateKey}T12:00:00`);

  return date.toLocaleDateString("hu-HU", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}


// ==========================================
// NAPTÁR MEGJELENÍTÉSE
// ==========================================

function renderFishingCalendar() {
  const grid = document.getElementById("calendarGrid");
  const monthLabel = document.getElementById("calendarMonthLabel");

  if (!grid || !monthLabel) return;

  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const todayKey = localDateKey(new Date());

  monthLabel.textContent = firstDay.toLocaleDateString("hu-HU", {
    year: "numeric",
    month: "long"
  });

  grid.innerHTML = "";

  const weekdays = ["H", "K", "Sze", "Cs", "P", "Szo", "V"];

  weekdays.forEach(day => {
    const element = document.createElement("div");
    element.className = "calendar-weekday";
    element.textContent = day;
    grid.appendChild(element);
  });

  // Hétfő legyen a hét első napja.
  const startOffset = (firstDay.getDay() + 6) % 7;

  for (let i = 0; i < startOffset; i++) {
    const empty = document.createElement("div");
    empty.className = "calendar-day empty";
    grid.appendChild(empty);
  }

  for (let day = 1; day <= lastDay.getDate(); day++) {
    const date = new Date(year, month, day);
    const dateKey = localDateKey(date);
    const record = getFishingRecord(dateKey);

    const isToday = dateKey === todayKey;
    const isFuture = dateKey > todayKey;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-day";
    button.textContent = day;

    if (isToday) button.classList.add("today");
    if (record) button.classList.add("has-record");
    if (record?.caught) button.classList.add("has-catch");
    if (isFuture) button.classList.add("future");

    button.disabled = isFuture;

    if (record) {
      button.title = record.caught
        ? "Horgászat – volt fogás"
        : "Horgászat – nem volt fogás";
    } else if (isToday) {
      button.title = "Mai horgásznapló rögzítése";
    } else {
      button.title = "Erre a napra nincs naplóbejegyzés";
    }

    button.addEventListener("click", () => {
      if (record) {
        showFishingRecord(record);
      } else if (isToday) {
        openFishingModal();
      }
    });

    grid.appendChild(button);
  }

  renderFishingHistory();
}


// ==========================================
// ELŐZŐ / KÖVETKEZŐ HÓNAP
// ==========================================

document.getElementById("prevCalendarMonth")?.addEventListener("click", () => {
  calendarDate = new Date(
    calendarDate.getFullYear(),
    calendarDate.getMonth() - 1,
    1
  );

  renderFishingCalendar();
});

document.getElementById("nextCalendarMonth")?.addEventListener("click", () => {
  const nextMonth = new Date(
    calendarDate.getFullYear(),
    calendarDate.getMonth() + 1,
    1
  );

  const currentMonth = new Date();
  currentMonth.setDate(1);

  // Jövőbeli hónapra ne lehessen továbblépni.
  if (nextMonth > currentMonth) return;

  calendarDate = nextMonth;
  renderFishingCalendar();
});


// ==========================================
// GPS ÉS IDŐJÁRÁS
// ==========================================

function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("A böngésző nem támogatja a GPS-helymeghatározást."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      position => resolve(position),
      error => reject(error),
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 60000
      }
    );
  });
}

async function getFishingWeather(latitude, longitude) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");

  url.searchParams.set("latitude", latitude);
  url.searchParams.set("longitude", longitude);
  url.searchParams.set(
    "current",
    "temperature_2m,wind_speed_10m,weather_code"
  );
  url.searchParams.set("timezone", "auto");

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Az időjárási adatok nem érhetők el.");
  }

  const data = await response.json();

  if (!data.current) {
    throw new Error("Nem érkezett időjárási adat.");
  }

  const current = data.current;

  const weatherNames = {
    0: "Derült",
    1: "Többnyire derült",
    2: "Részben felhős",
    3: "Borult",
    45: "Ködös",
    48: "Zúzmarás köd",
    51: "Enyhe szitálás",
    53: "Szitálás",
    55: "Erős szitálás",
    61: "Enyhe eső",
    63: "Eső",
    65: "Erős eső",
    71: "Enyhe havazás",
    73: "Havazás",
    75: "Erős havazás",
    80: "Zápor",
    81: "Erős zápor",
    82: "Heves zápor",
    95: "Zivatar",
    96: "Zivatar jégesővel",
    99: "Erős zivatar jégesővel"
  };

  const description =
    weatherNames[current.weather_code] || "Ismeretlen időjárás";

  return {
    description,
    temperature: current.temperature_2m,
    windSpeed: current.wind_speed_10m
  };
}

async function loadFishingLocationAndWeather() {
  const locationField = document.getElementById("fishingLocation");
  const weatherField = document.getElementById("fishingWeather");

  if (locationField) locationField.value = "Helymeghatározás...";
  if (weatherField) weatherField.value = "Időjárás lekérése...";

  try {
    const position = await getCurrentPosition();

    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    if (locationField) {
      locationField.value =
        `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
    }

    try {
      const weather = await getFishingWeather(latitude, longitude);

      const weatherText =
        `${weather.description}, ${weather.temperature} °C, ` +
        `szél: ${weather.windSpeed} km/h`;

      if (weatherField) weatherField.value = weatherText;
    } catch (error) {
      if (weatherField) {
        weatherField.value = "Az időjárás nem volt lekérhető.";
      }
    }
  } catch (error) {
    if (locationField) {
      locationField.value = "A GPS-helymeghatározás nem sikerült.";
    }

    if (weatherField) {
      weatherField.value = "Helyadat nélkül az időjárás nem kérhető le.";
    }
  }
}


// ==========================================
// ÚJ HORGÁSZNAPLÓ MEGNYITÁSA
// ==========================================

function openFishingModal() {
  const todayKey = localDateKey(new Date());

  // Új bejegyzés kizárólag a mai napra készülhet.
  const existingRecord = getFishingRecord(todayKey);

  if (existingRecord) {
    showFishingRecord(existingRecord);
    return;
  }

  pendingFishingRecord = {
    date: todayKey
  };

  const modal = document.getElementById("fishingModal");
  const form = document.getElementById("fishingForm");

  if (!modal || !form) return;

  form.reset();

  const catchDetails = document.getElementById("catchDetails");

  if (catchDetails) {
    catchDetails.hidden = true;
  }

  modal.showModal();

  loadFishingLocationAndWeather();
}


// ==========================================
// FOGÁS ADATAINAK MEGJELENÍTÉSE
// ==========================================

document.getElementById("fishingCaught")?.addEventListener("change", event => {
  const catchDetails = document.getElementById("catchDetails");

  if (catchDetails) {
    catchDetails.hidden = !event.target.checked;
  }
});


// ==========================================
// HORGÁSZNAPLÓ MENTÉSE
// ==========================================

document.getElementById("fishingForm")?.addEventListener("submit", event => {
  event.preventDefault();

  if (!pendingFishingRecord) return;

  const todayKey = localDateKey(new Date());

  // Biztonsági ellenőrzés: régi napra nem mentünk új bejegyzést.
  if (pendingFishingRecord.date !== todayKey) {
    alert("Új horgásznaplót csak az aktuális napra rögzíthetsz.");
    return;
  }

  const caught =
    document.getElementById("fishingCaught")?.checked || false;

  const catchDescription =
    document.getElementById("catchDescription")?.value.trim() || "";

  const note =
    document.getElementById("fishingNote")?.value.trim() || "";

  const location =
    document.getElementById("fishingLocation")?.value.trim() || "";

  const weather =
    document.getElementById("fishingWeather")?.value.trim() || "";

  const record = {
    date: todayKey,
    caught,
    catchDescription: caught ? catchDescription : "",
    note,
    location,
    weather,
    createdAt: new Date().toISOString()
  };

  fishingRecords = fishingRecords.filter(
    item => item.date !== todayKey
  );

  fishingRecords.push(record);

  saveFishingRecords();

  document.getElementById("fishingModal")?.close();

  pendingFishingRecord = null;

  renderFishingCalendar();
});


// ==========================================
// KORÁBBI NAPLÓBEJEGYZÉS MEGTEKINTÉSE
// ==========================================

function showFishingRecord(record) {
  if (!record) return;

  const date = formatFishingDate(record.date);

  const catchText = record.caught
    ? `Volt fogás.\n${record.catchDescription || "Nincs megadott fogásadat."}`
    : "Nem volt fogás.";

  const details = [
    date,
    "",
    catchText,
    "",
    record.note ? `Megjegyzés: ${record.note}` : "",
    record.location ? `GPS: ${record.location}` : "",
    record.weather ? `Időjárás: ${record.weather}` : ""
  ].filter(Boolean);

  alert(details.join("\n"));
}


// ==========================================
// KORÁBBI HORGÁSZNAPOK LISTÁJA
// ==========================================

function renderFishingHistory() {
  const container = document.getElementById("fishingHistory");
  if (!container) return;

  const sortedRecords = [...fishingRecords].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  if (!sortedRecords.length) {
    container.innerHTML = `
      <div class="empty-state">
        <p>Még nincs rögzített horgásznap.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = sortedRecords.map(record => `
    <button
      type="button"
      class="fishing-history-item"
      data-fishing-date="${record.date}"
    >
      <span class="fishing-history-date">
        ${formatFishingDate(record.date)}
      </span>

      <span class="fishing-history-result">
        ${record.caught ? "🎣 Volt fogás" : "Nem volt fogás"}
      </span>
    </button>
  `).join("");

  container.querySelectorAll("[data-fishing-date]").forEach(button => {
    button.addEventListener("click", () => {
      const record = getFishingRecord(button.dataset.fishingDate);
      if (record) showFishingRecord(record);
    });
  });
}


// ==========================================
// INDÍTÁS
// ==========================================

renderInventory();
renderShopping();
renderRods();
updateSelectOptions();
renderAssemblies();
renderFishingCalendar();

showPage("homePage", false);