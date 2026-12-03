// ==========================================
// PE-CA – TELJES ALKALMAZÁS
// Inventory + Select mód + méret- és márkaszűrő
// ==========================================

const $ = id => document.getElementById(id);

const STORAGE = {
  inventory: "peca_inventory",
  shopping: "peca_shopping",
  rods: "peca_rods",
  assemblies: "peca_assemblies"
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

let selectedProduct = null;
let editingRodId = null;
let selectedHotspot = null;
let previousCategoryPage = "homePage";

let historyStack = ["homePage"];
let historyIndex = 0;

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
    "Wobblerek"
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

  // ========================================
  // BERKLEY GUMIHALAK
  // ========================================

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

  // ========================================
  // REIVA – 10 CM
  // ========================================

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

  // ========================================
  // REIVA – 12,5 CM
  // ========================================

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

  // ========================================
  // REIVA – 14 CM
  // ========================================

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

  // ========================================
  // ZSINÓROK
  // ========================================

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

  // ========================================
  // JIGFEJEK
  // ========================================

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

  // A két horgászati mód termékeit külön kezeljük.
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

  // Alkategória szűrő – csak ott jelenik meg, ahol van értelme.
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

  // Többválasztós, összetett szűrőfülek.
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

function openQuantity(product) {
  selectedProduct = product;

  $("quantityProductName").textContent = product.name;
  $("quantityInput").value = 1;

  $("quantityModal").showModal();
}

$("quantityForm").addEventListener("submit", event => {
  event.preventDefault();

  if (!selectedProduct) return;

  const amount = Math.max(
    1,
    parseInt($("quantityInput").value, 10) || 1
  );

  const existing = inventory.find(x =>
    x.id === selectedProduct.id
  );

  if (existing) {
    existing.quantity += amount;
  } else {
    inventory.push({
      ...selectedProduct,
      quantity: amount
    });
  }

  save(STORAGE.inventory, inventory);

  $("quantityModal").close();
  selectedProduct = null;

  renderInventory();
  updateSelectOptions();
});

function changeQuantity(id, amount) {
  const item = inventory.find(x => x.id === id);
  if (!item) return;

  const reserved = assemblies.reduce((sum, assembly) => {
    let count = 0;

    if (assembly.fishId === id) count++;
    if (assembly.hookId === id) count++;

    return sum + count;
  }, 0);

  const nextQuantity = item.quantity + amount;

  if (nextQuantity < reserved) return;

  item.quantity = nextQuantity;

  if (item.quantity <= 0) {
    inventory = inventory.filter(x => x.id !== id);
  }

  save(STORAGE.inventory, inventory);

  renderInventory();
  updateSelectOptions();
}

function deleteInventoryItem(id) {
  const item = inventory.find(product => product.id === id);
  if (!item) return;

  const reserved = assemblies.reduce((sum, assembly) => {
    if (assembly.fishId === id) sum++;
    if (assembly.hookId === id) sum++;
    return sum;
  }, 0);

  if (reserved > 0) {
    alert("Ez a termék összeszerelt felszerelésben szerepel. Előbb szüntesd meg a párosítást, utána törölhető a teljes készlet.");
    return;
  }

  if (!confirm(`Biztosan törlöd a teljes készletet?\n\n${item.name} – ${item.quantity} db`)) {
    return;
  }

  inventory = inventory.filter(product => product.id !== id);
  save(STORAGE.inventory, inventory);
  renderInventory();
  updateSelectOptions();
}

function addToShopping(product) {
  if (!shopping.some(x => x.id === product.id)) {
    shopping.push({ ...product });
    save(STORAGE.shopping, shopping);
    renderShopping();
  }
}

function renderInventory() {
  renderProductCards(
    $("inventoryList"),
    inventory,
    "inventory"
  );

  updateSelectOptions();
}

function renderShopping() {
  renderProductCards(
    $("shoppingList"),
    shopping,
    "shopping"
  );

  if (!shopping.length) {
    $("shoppingList").innerHTML =
      `<div class="empty-state">A bevásárlólista jelenleg üres.</div>`;
  }
}

// ==========================================
// SELECT MÓD
// ==========================================

$("selectModeButton").addEventListener("click", () => {
  $("selectPanel").classList.toggle("hidden");
  $("selectMessage").textContent = "";
  updateSelectOptions();
});

$("cancelSelectButton").addEventListener("click", () => {
  $("selectPanel").classList.add("hidden");
  $("selectMessage").textContent = "";
});

$("assembledToggle").addEventListener("click", () => {
  const panel = $("assembledPanel");
  panel.classList.toggle("hidden");

  if (!panel.classList.contains("hidden")) {
    $("normalInventoryPanel").classList.add("hidden");
    renderAssemblies();
  } else {
    $("normalInventoryPanel").classList.remove("hidden");
  }
});

function getFishItems() {
  return inventory.filter(item =>
    item.category === "Gumihalak" &&
    item.quantity > 0
  );
}

function getHookItems() {
  return inventory.filter(item =>
    item.category === "Horgok" &&
    item.quantity > 0
  );
}

function updateSelectOptions() {
  const fishSelect = $("selectFish");
  const hookSelect = $("selectHook");

  if (!fishSelect || !hookSelect) return;

  const previousFish = fishSelect.value;
  const previousHook = hookSelect.value;

  fishSelect.innerHTML =
    `<option value="">Válassz gumihalat</option>`;

  hookSelect.innerHTML =
    `<option value="">Válassz horgot</option>`;

  getFishItems().forEach(item => {
    const option = document.createElement("option");

    option.value = item.id;
    option.textContent =
      `${item.name} – ${item.quantity} db`;

    fishSelect.appendChild(option);
  });

  getHookItems().forEach(item => {
    const option = document.createElement("option");

    option.value = item.id;
    option.textContent =
      `${item.name} – ${item.quantity} db`;

    hookSelect.appendChild(option);
  });

  if ([...fishSelect.options].some(o =>
    o.value === previousFish
  )) {
    fishSelect.value = previousFish;
  }

  if ([...hookSelect.options].some(o =>
    o.value === previousHook
  )) {
    hookSelect.value = previousHook;
  }
}

$("createAssemblyButton").addEventListener("click", () => {
  const fishId = $("selectFish").value;
  const hookId = $("selectHook").value;
  const name = $("assembledName").value.trim();

  const message = $("selectMessage");
  message.textContent = "";

  if (!fishId || !hookId) {
    message.textContent =
      "Válassz ki egy gumihalat és egy horgot!";
    return;
  }

  if (!name) {
    message.textContent =
      "Adj nevet az összeszerelt felszerelésnek!";
    $("assembledName").focus();
    return;
  }

  const fish = inventory.find(x => x.id === fishId);
  const hook = inventory.find(x => x.id === hookId);

  if (!fish || !hook ||
      fish.quantity < 1 ||
      hook.quantity < 1) {
    message.textContent =
      "Valamelyik termékből nincs elegendő készlet.";
    return;
  }

  fish.quantity -= 1;
  hook.quantity -= 1;

  inventory = inventory.filter(item =>
    item.quantity > 0
  );

  assemblies.push({
    id: `assembly-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name,
    fishId: fish.id,
    hookId: hook.id,
    fishName: fish.name,
    hookName: hook.name,
    fishImage: fish.image || "",
    hookImage: hook.image || "",
    fishDescription: fish.description || "",
    hookDescription: hook.description || "",
    createdAt: new Date().toISOString()
  });

  save(STORAGE.inventory, inventory);
  save(STORAGE.assemblies, assemblies);

  $("assembledName").value = "";
  $("selectFish").value = "";
  $("selectHook").value = "";

  renderInventory();
  renderAssemblies();
  updateSelectOptions();

  message.textContent =
    "A felszerelés sikeresen összeállítva!";
});

function renderAssemblies() {
  const container = $("assembledList");

  const search = $("assembledSearch").value
    .trim()
    .toLocaleLowerCase("hu");

  container.innerHTML = "";

  const filtered = assemblies.filter(item =>
    item.name.toLocaleLowerCase("hu").includes(search)
  );

  if (!filtered.length) {
    container.innerHTML = `
      <div class="empty-state">
        ${assemblies.length
          ? "Nincs ilyen nevű felszerelés."
          : "Még nincs összepárosított felszerelésed."}
      </div>`;
    return;
  }

  filtered.forEach(assembly => {
    const card = document.createElement("article");
    card.className = "assembly-card";

    const fishImage = assembly.fishImage
      ? `<img src="${escapeHTML(assembly.fishImage)}"
          alt="${escapeHTML(assembly.fishName)}"
          onerror="this.style.display='none'">`
      : "";

    const hookImage = assembly.hookImage
      ? `<img src="${escapeHTML(assembly.hookImage)}"
          alt="${escapeHTML(assembly.hookName)}"
          onerror="this.style.display='none'">`
      : "";

    card.innerHTML = `
      <span class="assembly-badge">ÖSSZESZERELT</span>
      <h3>${escapeHTML(assembly.name)}</h3>

      <div class="assembly-parts">
        <div class="assembly-part">
          ${fishImage}
          <strong>${escapeHTML(assembly.fishName)}</strong>
          <small>Gumihal</small>
        </div>

        <div class="assembly-part">
          ${hookImage}
          <strong>${escapeHTML(assembly.hookName)}</strong>
          <small>Horog</small>
        </div>
      </div>

      <div class="assembly-actions">
        <button class="icon-button danger"
          title="Párosítás megszüntetése">↩</button>
      </div>
    `;

    card.querySelector("button").addEventListener("click", () =>
      disassemble(assembly.id)
    );

    container.appendChild(card);
  });
}

$("assembledSearch").addEventListener("input", renderAssemblies);

function disassemble(assemblyId) {
  const assembly = assemblies.find(x =>
    x.id === assemblyId
  );

  if (!assembly) return;

  if (!confirm(
    `Megszünteted ezt a párosítást?\n\n${assembly.name}\n\nA gumihal és a horog visszakerül az Inventoryba.`
  )) return;

  restoreInventoryProduct(assembly.fishId, assembly);
  restoreInventoryProduct(assembly.hookId, assembly);

  assemblies = assemblies.filter(x =>
    x.id !== assemblyId
  );

  save(STORAGE.inventory, inventory);
  save(STORAGE.assemblies, assemblies);

  renderInventory();
  renderAssemblies();
}

function restoreInventoryProduct(productId, assembly) {
  let item = inventory.find(x => x.id === productId);

  if (item) {
    item.quantity += 1;
    return;
  }

  const originalProduct = products.find(x =>
    x.id === productId
  );

  if (originalProduct) {
    inventory.push({
      ...originalProduct,
      quantity: 1
    });
    return;
  }

  const isFish = assembly.fishId === productId;

  inventory.push({
    id: productId,
    name: isFish ? assembly.fishName : assembly.hookName,
    image: isFish ? assembly.fishImage : assembly.hookImage,
    description: isFish
      ? assembly.fishDescription
      : assembly.hookDescription,
    category: isFish ? "Gumihalak" : "Horgok",
    subcategory: "",
    quantity: 1
  });
}

// ==========================================
// INVENTORY / BOTOK FÜLEK
// ==========================================

$("inventoryTab").addEventListener("click", () => {
  $("inventoryTab").classList.add("active");
  $("rodsTab").classList.remove("active");
  $("inventoryPanel").classList.remove("hidden");
  $("rodsPanel").classList.add("hidden");
});

$("rodsTab").addEventListener("click", () => {
  $("rodsTab").classList.add("active");
  $("inventoryTab").classList.remove("active");
  $("rodsPanel").classList.remove("hidden");
  $("inventoryPanel").classList.add("hidden");
  renderRods();
});

// ==========================================
// BOTOK
// ==========================================

$("addRodButton").addEventListener("click", () =>
  openRodModal()
);

function openRodModal(rod = null) {
  editingRodId = rod?.id || null;

  $("rodModalTitle").textContent =
    rod ? "Bot szerkesztése" : "Új bot hozzáadása";

  $("rodName").value = rod?.name || "";
  $("rodBrand").value = rod?.brand || "";
  $("rodType").value = rod?.type || "";
  $("rodLength").value = rod?.length || "";
  $("rodWeight").value = rod?.weight || "";
  $("reelBrand").value = rod?.reelBrand || "";
  $("reelType").value = rod?.reelType || "";
  $("reelSize").value = rod?.reelSize || "";
  $("rodPhoto").value = "";

  $("rodModal").showModal();
}

$("rodForm").addEventListener("submit", async event => {
  event.preventDefault();

  const oldRod = rods.find(r =>
    r.id === editingRodId
  );

  const file = $("rodPhoto").files[0];
  let photo = oldRod?.photo || "";

  if (file) {
    photo = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  const rod = {
    id: editingRodId || `rod-${Date.now()}`,
    name: $("rodName").value.trim(),
    brand: $("rodBrand").value.trim(),
    type: $("rodType").value.trim(),
    length: $("rodLength").value.trim(),
    weight: $("rodWeight").value.trim(),
    reelBrand: $("reelBrand").value.trim(),
    reelType: $("reelType").value.trim(),
    reelSize: $("reelSize").value.trim(),
    photo,
    hotspots: oldRod?.hotspots || []
  };

  if (oldRod) {
    rods = rods.map(r =>
      r.id === oldRod.id ? rod : r
    );
  } else {
    rods.push(rod);
  }

  save(STORAGE.rods, rods);
  $("rodModal").close();
  renderRods();
});

function renderRods() {
  const container = $("rodList");
  container.innerHTML = "";

  if (!rods.length) {
    container.innerHTML =
      `<div class="empty-state">Még nem adtál hozzá botot.</div>`;
    return;
  }

  rods.forEach(rod => {
    const card = document.createElement("article");
    card.className = "rod-card";

    card.innerHTML = `
      <h3>${escapeHTML(rod.name)}</h3>

      ${rod.photo ? `
        <div class="rod-photo-wrap">
          <img class="rod-photo" src="${rod.photo}"
            alt="${escapeHTML(rod.name)}">
          <div class="hotspot-layer"></div>
        </div>` : `
        <div class="empty-state">
          Ehhez a bothoz még nincs fénykép.
        </div>`}

      <p><b>Bot:</b> ${escapeHTML(rod.brand)} ${escapeHTML(rod.type)}</p>
      <p><b>Hossz:</b> ${escapeHTML(rod.length)}
        · <b>Dobósúly:</b> ${escapeHTML(rod.weight)}</p>
      <p><b>Orsó:</b> ${escapeHTML(rod.reelBrand)}
        ${escapeHTML(rod.reelType)} ${escapeHTML(rod.reelSize)}</p>

      <div class="hotspot-list"></div>

      <div class="card-actions">
        <button class="icon-button" data-edit>✎</button>
        <button class="icon-button danger" data-delete>✕</button>
      </div>
    `;

    const photoWrap = card.querySelector(".rod-photo-wrap");
    const layer = card.querySelector(".hotspot-layer");

    if (photoWrap && rod.hotspots) {
      rod.hotspots.forEach(point => {
        const marker = document.createElement("button");
        marker.className = "hotspot";
        marker.style.left = `${point.x}%`;
        marker.style.top = `${point.y}%`;
        marker.title = point.name;

        marker.addEventListener("click", event => {
          event.stopPropagation();
          alert(
            `${point.name}\n\n${point.description || ""}`
          );
        });

        layer.appendChild(marker);

        const label = document.createElement("button");
        label.className = "hotspot-label";
        label.textContent = point.name;

        label.addEventListener("click", () =>
          alert(
            `${point.name}\n\n${point.description || ""}`
          )
        );

        card.querySelector(".hotspot-list")
          .appendChild(label);
      });

      photoWrap.addEventListener("click", event => {
        if (event.target.classList.contains("hotspot")) return;

        const rect = photoWrap.getBoundingClientRect();

        const x =
          ((event.clientX - rect.left) / rect.width) * 100;

        const y =
          ((event.clientY - rect.top) / rect.height) * 100;

        selectedHotspot = {
          rodId: rod.id,
          x,
          y
        };

        $("hotspotName").value = "";
        $("hotspotDescription").value = "";

        $("hotspotModal").showModal();
      });
    }

    card.querySelector("[data-edit]").addEventListener("click", () =>
      openRodModal(rod)
    );

    card.querySelector("[data-delete]").addEventListener("click", () => {
      if (confirm(`Biztosan törlöd ezt a botot: ${rod.name}?`)) {
        rods = rods.filter(r => r.id !== rod.id);
        save(STORAGE.rods, rods);
        renderRods();
      }
    });

    container.appendChild(card);
  });
}

$("hotspotForm").addEventListener("submit", event => {
  event.preventDefault();

  if (!selectedHotspot) return;

  const rod = rods.find(r =>
    r.id === selectedHotspot.rodId
  );

  if (!rod) return;

  rod.hotspots ||= [];

  rod.hotspots.push({
    x: selectedHotspot.x,
    y: selectedHotspot.y,
    name: $("hotspotName").value.trim() || "Új pont",
    description: $("hotspotDescription").value.trim()
  });

  save(STORAGE.rods, rods);

  $("hotspotModal").close();
  selectedHotspot = null;

  renderRods();
});

// ==========================================
// MODALOK BEZÁRÁSA
// ==========================================

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () =>
    $(button.dataset.close).close()
  );
});

// ==========================================
// INDÍTÁS
// ==========================================

renderInventory();
renderShopping();
renderRods();
updateSelectOptions();
renderAssemblies();
showPage("homePage", false);