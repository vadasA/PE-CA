// ==========================================
// PE-CA – TELJES ALKALMAZÁS
// Inventory + Select mód + saját termékek
// ==========================================

const $ = id => document.getElementById(id);

const STORAGE = {
  inventory: "peca_inventory",
  shopping: "peca_shopping",
  rods: "peca_rods",
  assemblies: "peca_assemblies",
  customProducts: "peca_custom_products",
  calendar: "peca_calendar_days"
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
let customProducts = read(STORAGE.customProducts);

let calendarDays = read(STORAGE.calendar);
let calendarYear = new Date().getFullYear();
let editingProductId = null;
let currentProductFishingStyle = "";
let currentProductCategory = "";
let currentProductSubcategories = [];
let currentProductSubcategory = "";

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
    name:"8X-es fonott zsinór 0.16",
    brand:"Daiwa",
    category:"Zsinórok",
    subcategory:"Fonott",
    image:"fonottdaiwa.png",
    description:"Daiwa J-Braid X8 Dark Green 0.16mm",
    url:"https://jadabo.com/daiwa-j-braid-x8-dark-green-016mm-900kg-150m-p37378"
  },
  {
    id:"z2",
    name:"Shimano Kairiki 8+",
    brand:"Shimano",
    category:"Zsinórok",
    subcategory:"Fonott",
    image:"fonottshimano.png",
    description:"Shimano Kairiki 8+ 150m Mantis Green 0.16mm",
    url:"https://www.halcatraz.hu/webaruhaz/zsinorok/fonott/shimano-fonott-zsinor/34209/shimano-kairiki-8-150m-mantis-green-0-16mm-shimano-kairiki-fonott-pergeto-zsinor-0-16mm"
  },

  // JIGFEJEK

  {
    id:"j1",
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
        subcategories[category] || [],
        pageId === "feederPage" ? "Feeder" : "Pergetés"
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
// SAJÁT TERMÉKEK
// ==========================================

function allProducts() {
  return [...products, ...customProducts];
}

function updateCustomProductCategories(selectedCategory = "") {
  const style = $("customProductFishingStyle").value;
  const categorySelect = $("customProductCategory");

  const categories = style === "Feeder"
    ? feederCategories
    : style === "Pergetés"
      ? spinningCategories
      : [];

  categorySelect.innerHTML =
    `<option value="">Válassz kategóriát</option>` +
    categories.map(category =>
      `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`
    ).join("");

  if (categories.includes(selectedCategory)) {
    categorySelect.value = selectedCategory;
  }

  updateCustomProductSubcategories();
}

function updateCustomProductSubcategories(selectedSubcategory = "") {
  const style = $("customProductFishingStyle").value;
  const category = $("customProductCategory").value;

  const source = style === "Feeder"
    ? feederSubcategories
    : spinningSubcategories;

  const subcategories = source[category] || [];
  const select = $("customProductSubcategory");

  select.innerHTML =
    `<option value="">Nincs alkategória</option>` +
    subcategories.map(subcategory =>
      `<option value="${escapeHTML(subcategory)}">${escapeHTML(subcategory)}</option>`
    ).join("");

  if (subcategories.includes(selectedSubcategory)) {
    select.value = selectedSubcategory;
  }
}

function ensureCustomProductModal() {
  if ($("customProductModal")) return;

  const modal = document.createElement("dialog");
  modal.id = "customProductModal";
  modal.className = "modal";

  modal.innerHTML = `
    <form id="customProductForm">
      <h2 id="customProductModalTitle">Új saját termék</h2>

      <label>
        Horgászmód
        <select id="customProductFishingStyle" required>
          <option value="">Válassz horgászmódot</option>
          <option value="Feeder">Feeder</option>
          <option value="Pergetés">Pergetés</option>
        </select>
      </label>

      <label>
        Kategória
        <select id="customProductCategory" required>
          <option value="">Először válassz horgászmódot</option>
        </select>
      </label>

      <label>
        Alkategória
        <select id="customProductSubcategory">
          <option value="">Nincs alkategória</option>
        </select>
      </label>

      <label>
        Termék neve
        <input id="customProductName" required maxlength="100">
      </label>

      <label>
        Márka
        <input id="customProductBrand" maxlength="60">
      </label>

      <label>
        Méret
        <input id="customProductSize" maxlength="40"
          placeholder="pl. 10 cm, 15 g, 0.16 mm">
      </label>

      <label>
        Kép
        <input id="customProductImage" type="file"
          accept="image/png,image/jpeg,image/webp">
      </label>

      <p id="customProductImageInfo" class="muted">
        PNG, JPG vagy WEBP kép. Ajánlott legfeljebb 1,5 MB.
      </p>

      <img id="customProductPreview"
        class="custom-product-preview hidden"
        alt="Termékkép előnézet">

      <label>
        Leírás
        <textarea id="customProductDescription"
          rows="3" maxlength="500"></textarea>
      </label>

      <label>
        Termék weboldala (nem kötelező)
        <input id="customProductUrl" type="url"
          placeholder="https://...">
      </label>

      <div class="modal-actions">
        <button type="button" class="secondary-button"
          data-close="customProductModal">Mégse</button>
        <button type="submit" class="primary-button">Mentés</button>
      </div>
    </form>
  `;

  document.body.appendChild(modal);

  modal.querySelector('[data-close="customProductModal"]')
    .addEventListener("click", () => {
      modal.close();
    });

  $("customProductFishingStyle").addEventListener("change", () => {
    updateCustomProductCategories();
  });

  $("customProductCategory").addEventListener("change", () => {
    updateCustomProductSubcategories();
  });

  $("customProductImage").addEventListener("change", previewCustomImage);

  $("customProductForm").addEventListener("submit", saveCustomProduct);
}

function previewCustomImage() {
  const file = $("customProductImage").files[0];
  const preview = $("customProductPreview");

  if (!file) {
    preview.src = "";
    preview.classList.add("hidden");
    return;
  }

  if (!file.type.startsWith("image/")) {
    alert("Kérlek, képfájlt válassz.");
    $("customProductImage").value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("A kép túl nagy. Válassz 5 MB-nál kisebb képet.");
    $("customProductImage").value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    preview.src = reader.result;
    preview.classList.remove("hidden");
  };

  reader.readAsDataURL(file);
}

function openCustomProductModal(product = null) {
  ensureCustomProductModal();

  editingProductId = product?.id || null;

  $("customProductModalTitle").textContent =
    product ? "Saját termék szerkesztése" : "Új saját termék";

  $("customProductName").value = product?.name || "";
  $("customProductBrand").value = product?.brand || "";
  $("customProductSize").value = product?.size || "";
  $("customProductDescription").value = product?.description || "";
  $("customProductUrl").value = product?.url || "";
  $("customProductImage").value = "";

  const selectedStyle = product?.fishingStyle ||
    currentProductFishingStyle ||
    "";

  $("customProductFishingStyle").value = selectedStyle;

  updateCustomProductCategories(
    product?.category || currentProductCategory
  );

  updateCustomProductSubcategories(
    product?.subcategory || currentProductSubcategory
  );

  const preview = $("customProductPreview");

  if (product?.image && product.image.startsWith("data:")) {
    preview.src = product.image;
    preview.classList.remove("hidden");
  } else {
    preview.src = "";
    preview.classList.add("hidden");
  }

  $("customProductModal").showModal();
}

async function saveCustomProduct(event) {
  event.preventDefault();

  const name = $("customProductName").value.trim();
  const fishingStyle = $("customProductFishingStyle").value;
  const category = $("customProductCategory").value;
  const subcategory = $("customProductSubcategory").value;

  if (!name) {
    alert("A termék neve kötelező.");
    return;
  }

  if (!fishingStyle) {
    alert("Válassz horgászmódot.");
    $("customProductFishingStyle").focus();
    return;
  }

  const allowedCategories = fishingStyle === "Feeder"
    ? feederCategories
    : spinningCategories;

  if (!allowedCategories.includes(category)) {
    alert("Válassz egy érvényes kategóriát.");
    $("customProductCategory").focus();
    return;
  }

  const oldProduct = customProducts.find(p =>
    p.id === editingProductId
  );

  let image = oldProduct?.image || "";

  const file = $("customProductImage").files[0];

  if (file) {
    try {
      image = await readAndResizeImage(file);
    } catch (error) {
      alert("A képet nem sikerült beolvasni.");
      return;
    }
  }

  const product = {
    ...(oldProduct || {}),
    id: editingProductId ||
      `custom-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name,
    brand: $("customProductBrand").value.trim(),
    size: $("customProductSize").value.trim(),
    fishingStyle,
    category,
    subcategory,
    image,
    description: $("customProductDescription").value.trim(),
    url: $("customProductUrl").value.trim(),
    isCustom: true
  };

  const previousCustomProducts = [...customProducts];

  if (oldProduct) {
    customProducts = customProducts.map(p =>
      p.id === oldProduct.id ? product : p
    );
  } else {
    customProducts.push(product);
  }

  try {
    save(STORAGE.customProducts, customProducts);
  } catch (error) {
    customProducts = previousCustomProducts;

    alert(
      "Nem sikerült elmenteni a terméket. " +
      "Valószínűleg megtelt a böngésző tárhelye. " +
      "Próbálj kisebb képet választani."
    );
    return;
  }

  $("customProductModal").close();
  editingProductId = null;

  if ($("productsPage")?.classList.contains("active")) {
    refreshCurrentProductList();
  }

  renderInventory();
  renderShopping();
}

function readAndResizeImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        const maxSize = 800;
        let width = image.width;
        let height = image.height;

        if (width > maxSize || height > maxSize) {
          const ratio = Math.min(
            maxSize / width,
            maxSize / height
          );

          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, width, height);

        const outputType =
          file.type === "image/png"
            ? "image/png"
            : "image/jpeg";

        const dataUrl = outputType === "image/png"
          ? canvas.toDataURL("image/png")
          : canvas.toDataURL("image/jpeg", 0.82);

        resolve(dataUrl);
      };

      image.onerror = reject;
      image.src = reader.result;
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function deleteCustomProduct(product) {
  if (!product.isCustom) return;

  const inInventory = inventory.some(item =>
    item.id === product.id
  );

  const inAssembly = assemblies.some(assembly =>
    assembly.fishId === product.id ||
    assembly.hookId === product.id
  );

  if (inInventory || inAssembly) {
    alert(
      "Ezt a terméket jelenleg nem lehet törölni, mert " +
      "az Inventoryban vagy egy összeszerelt felszerelésben szerepel. " +
      "Először távolítsd el onnan."
    );
    return;
  }

  if (!confirm(
    `Biztosan törlöd ezt a saját terméket?\n\n${product.name}`
  )) return;

  customProducts = customProducts.filter(item =>
    item.id !== product.id
  );

  shopping = shopping.filter(item =>
    item.id !== product.id
  );

  save(STORAGE.customProducts, customProducts);
  save(STORAGE.shopping, shopping);

  refreshCurrentProductList();
  renderShopping();
}

function addCustomProductButton(container) {
  const button = document.createElement("button");

  button.type = "button";
  button.className = "primary-button custom-product-add-button";
  button.textContent = "＋ Saját termék hozzáadása";

  button.addEventListener("click", () => {
    openCustomProductModal();
  });

  container.appendChild(button);
}

// ==========================================
// TERMÉKKATEGÓRIA ÉS SZŰRŐK
// ==========================================

let refreshCurrentProductList = () => {};

function showCategoryProducts(category, subcategories, fishingStyle) {
  currentProductFishingStyle = fishingStyle;
  currentProductCategory = category;
  currentProductSubcategories = subcategories || [];
  currentProductSubcategory = "";

  $("productsTitle").textContent = category;
  showPage("productsPage");

  const filters = $("filterArea");
  filters.innerHTML = "";

  const search = document.createElement("input");
  search.type = "search";
  search.placeholder = "Keresés a termékek között...";
  filters.appendChild(search);

  let subSelect = null;

  if (subcategories.length) {
    subSelect = document.createElement("select");

    subSelect.innerHTML =
      `<option value="">Minden alkategória</option>` +
      subcategories.map(s =>
        `<option value="${escapeHTML(s)}">${escapeHTML(s)}</option>`
      ).join("");

    filters.appendChild(subSelect);
  }

  let brandSelect = null;

  if (category === "Gumihalak") {
    brandSelect = document.createElement("select");

    brandSelect.innerHTML = `
      <option value="">Minden márka</option>
      <option value="Berkley">Berkley</option>
      <option value="Reiva">Reiva</option>
      <option value="Fox">Fox</option>
    `;

    filters.appendChild(brandSelect);
  }

  let sizeSelect = null;

  if (category === "Gumihalak") {
    sizeSelect = document.createElement("select");

    sizeSelect.innerHTML = `
      <option value="">Minden méret</option>
      <option value="10 cm">10 cm</option>
      <option value="12,5 cm">12,5 cm</option>
      <option value="14 cm">14 cm</option>
      <option value="15 cm">15 cm</option>
    `;

    filters.appendChild(sizeSelect);
  }

  function update() {
    const term = search.value.toLocaleLowerCase("hu");
    const sub = subSelect?.value || "";
    const brand = brandSelect?.value || "";
    const size = sizeSelect?.value || "";

    currentProductSubcategory = sub;

    let list = allProducts().filter(p => {
      if (p.category !== category) return false;

      // Gyári termékek maradnak az eddigi kategóriájukban.
      if (!p.isCustom) return true;

      // Régebbi saját termékeknél még nincs horgászmód.
      // Ezeket kompatibilitás miatt továbbra is megjelenítjük.
      if (!p.fishingStyle) return true;

      // Az új saját termék csak a saját horgászmódjánál látható.
      return p.fishingStyle === currentProductFishingStyle;
    });

    if (sub) {
      list = list.filter(p =>
        p.subcategory === sub
      );
    }

    if (brand) {
      list = list.filter(p =>
        p.brand === brand
      );
    }

    if (size) {
      list = list.filter(p =>
        p.size === size
      );
    }

    if (term) {
      list = list.filter(p =>
        `${p.name} ${p.description || ""} ${p.brand || ""} ${p.size || ""}`
          .toLocaleLowerCase("hu")
          .includes(term)
      );
    }

    renderProductCards(
      $("productList"),
      list,
      "catalog"
    );
  }

  refreshCurrentProductList = update;

  search.addEventListener("input", update);
  subSelect?.addEventListener("change", update);
  brandSelect?.addEventListener("change", update);
  sizeSelect?.addEventListener("change", update);

  update();
}

$("productsBack").addEventListener("click", () =>
  showPage(previousCategoryPage)
);

// ==========================================
// FŐMENÜ – SAJÁT TERMÉK HOZZÁADÁSA
// ==========================================

if ($("homeAddProductButton")) {
  $("homeAddProductButton").addEventListener("click", () => {
    currentProductFishingStyle = "";
    currentProductCategory = "";
    currentProductSubcategories = [];
    currentProductSubcategory = "";

    ensureCustomProductModal();
    openCustomProductModal();
  });
}

// ==========================================
// IKONOK
// ==========================================

const backpackIcon = `
<svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M5 8.5 7 5h10l2 3.5v11H5z"/>
  <path d="M5 8.5h14M9 5l1 3.5M15 5l-1 3.5M9 12h6"/>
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

  if (mode === "catalog") {
    addCustomProductButton(container);
  }

  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = mode === "catalog"
      ? "Ebben a kategóriában még nincsenek termékek."
      : "Itt még nincsenek termékek.";

    container.appendChild(empty);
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
        ${product.brand
          ? `<p><b>Márka:</b> ${escapeHTML(product.brand)}</p>`
          : ""}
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
          ${product.isCustom
            ? `<button class="icon-button"
                title="Saját termék szerkesztése"
                data-action="edit">✎</button>
               <button class="icon-button danger"
                title="Saját termék törlése"
                data-action="delete">✕</button>`
            : ""}
        </div>`;

      card.querySelector('[data-action="inventory"]')
        .addEventListener("click", () =>
          openQuantity(product)
        );

      card.querySelector('[data-action="link"]')
        ?.addEventListener("click", () => {
          window.open(product.url, "_blank", "noopener");
        });

      card.querySelector('[data-action="edit"]')
        ?.addEventListener("click", () =>
          openCustomProductModal(product)
        );

      card.querySelector('[data-action="delete"]')
        ?.addEventListener("click", () =>
          deleteCustomProduct(product)
        );
    }

    if (mode === "inventory") {
      const item = inventory.find(x =>
        x.id === product.id
      );

      const quantity = item?.quantity || 0;

      card.classList.add("inventory-card");

      card.innerHTML = `
        ${image}
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description || "")}</p>
        ${product.size
          ? `<p><b>Méret:</b> ${escapeHTML(product.size)}</p>`
          : ""}

        <div class="inventory-actions">
          <div class="inventory-actions-row inventory-actions-top ${product.url ? "" : "no-product-link"}">
            ${product.url
              ? `<button class="icon-button" data-action="link"
                  title="Termék megnyitása">↗</button>`
              : ""}
            <button class="icon-button"
              data-action="minus"
              title="Darabszám csökkentése">−</button>
            <span class="quantity-box ${quantity < 2 ? "low" : ""}">
              ${quantity}
            </span>
            <button class="icon-button"
              data-action="plus"
              title="Darabszám növelése">＋</button>
          </div>
          <div class="inventory-actions-row inventory-actions-bottom">
            <button class="icon-button note"
              data-action="shopping"
              title="Bevásárlólistához adás">
              ${noteIcon}
            </button>
            <button class="icon-button danger"
              data-action="delete"
              title="Teljes termék törlése">✕</button>
          </div>
        </div>`;

      card.querySelector('[data-action="link"]')
        ?.addEventListener("click", () => {
          window.open(product.url, "_blank", "noopener");
        });

      card.querySelector('[data-action="minus"]')
        .addEventListener("click", () =>
          changeQuantity(product.id, -1)
        );

      card.querySelector('[data-action="plus"]')
        .addEventListener("click", () =>
          changeQuantity(product.id, 1)
        );

      card.querySelector('[data-action="shopping"]')
        .addEventListener("click", () =>
          addToShopping(product)
        );

      card.querySelector('[data-action="delete"]')
        .addEventListener("click", () =>
          deleteInventoryProduct(product.id)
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

  if (nextQuantity < reserved) {
    alert("Ezt a darabot egy összeszerelt felszerelés használja.");
    return;
  }

  item.quantity = nextQuantity;

  if (item.quantity <= 0) {
    inventory = inventory.filter(x => x.id !== id);
  }

  save(STORAGE.inventory, inventory);

  renderInventory();
  updateSelectOptions();
}

function deleteInventoryProduct(id) {
  const item = inventory.find(x => x.id === id);
  if (!item) return;

  const reserved = assemblies.some(assembly =>
    assembly.fishId === id ||
    assembly.hookId === id
  );

  if (reserved) {
    alert(
      "Ez a termék egy összeszerelt felszerelésben szerepel. " +
      "Először szüntesd meg a párosítást."
    );
    return;
  }

  if (!confirm(
    `Biztosan törlöd az összes darabot az Inventoryból?\n\n${item.name}`
  )) return;

  inventory = inventory.filter(x => x.id !== id);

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

  const originalProduct = allProducts().find(x =>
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
// HORGÁSZNAPTÁR – ÉVES NÉZET
// ==========================================

const calendarMonthNames = [
  "JANUÁR",
  "FEBRUÁR",
  "MÁRCIUS",
  "ÁPRILIS",
  "MÁJUS",
  "JÚNIUS",
  "JÚLIUS",
  "AUGUSZTUS",
  "SZEPTEMBER",
  "OKTÓBER",
  "NOVEMBER",
  "DECEMBER"
];

const calendarWeekdays = [
  "H",
  "K",
  "SZE",
  "CS",
  "P",
  "SZO",
  "V"
];

// Dátum egyedi azonosítója
function calendarDateKey(year, month, day) {

  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

}


// NAPTÁR MEGJELENÍTÉSE
function renderFishingCalendar() {

  const container = $("calendarMonths");

  if (!container) return;

  $("calendarYearLabel").textContent = calendarYear;

  container.innerHTML = "";

  // Mind a 12 hónap létrehozása
  calendarMonthNames.forEach((monthName, monthIndex) => {

    const monthCard = document.createElement("section");

    monthCard.className = "calendar-month";


    // Hónap neve
    const heading = document.createElement("h2");

    heading.className = "calendar-month-title";

    heading.textContent = monthName;

    monthCard.appendChild(heading);


    // Napok rácsa
    const grid = document.createElement("div");

    grid.className = "calendar-days-grid";


    // Hét napjai
    calendarWeekdays.forEach(dayName => {

      const weekday = document.createElement("span");

      weekday.className = "calendar-weekday";

      weekday.textContent = dayName;

      grid.appendChild(weekday);

    });


    // Hónap első napja
    const firstDay = new Date(
      calendarYear,
      monthIndex,
      1
    );

    // Hónap napjainak száma
    const daysInMonth = new Date(
      calendarYear,
      monthIndex + 1,
      0
    ).getDate();


    // Hétfő legyen az első nap
    const mondayFirstOffset =
      (firstDay.getDay() + 6) % 7;


    // Üres helyek a hónap elején
    for (
      let blank = 0;
      blank < mondayFirstOffset;
      blank++
    ) {

      const empty = document.createElement("span");

      empty.className = "calendar-day-empty";

      grid.appendChild(empty);

    }


    // Hónap napjainak létrehozása
    for (
      let day = 1;
      day <= daysInMonth;
      day++
    ) {

      const key = calendarDateKey(
        calendarYear,
        monthIndex,
        day
      );

      const dateButton = document.createElement("button");

      dateButton.type = "button";

      dateButton.className = "calendar-day";

      dateButton.textContent = day;

      dateButton.setAttribute(
        "aria-label",
        `${calendarYear}. ${monthIndex + 1}. ${day}.`
      );

      dateButton.setAttribute(
        "aria-pressed",
        calendarDays.includes(key) ? "true" : "false"
      );


      // Már kijelölt dátum
      if (calendarDays.includes(key)) {

        dateButton.classList.add("selected");

      }


      // Mai nap kiemelése
      const today = new Date();

      if (
        today.getFullYear() === calendarYear &&
        today.getMonth() === monthIndex &&
        today.getDate() === day
      ) {

        dateButton.classList.add("today");

      }


      // KATTINTÁS A DÁTUMRA
      dateButton.addEventListener("click", () => {

        if (calendarDays.includes(key)) {

          // Kijelölés megszüntetése
          calendarDays = calendarDays.filter(
            date => date !== key
          );

        } else {

          // Új dátum kijelölése
          calendarDays.push(key);

        }


        // Mentés a telefon tárhelyére
        save(
          STORAGE.calendar,
          calendarDays
        );


        // Naptár frissítése
        renderFishingCalendar();

      });


      grid.appendChild(dateButton);

    }


    monthCard.appendChild(grid);

    container.appendChild(monthCard);

  });


  // Megjelölt napok száma
  const count = calendarDays.length;

  $("calendarMarkedCount").textContent =
    `${count} megjelölt nap`;

}


// ELŐZŐ ÉV
$("calendarPrevYear")?.addEventListener("click", () => {

  calendarYear--;

  renderFishingCalendar();

});


// KÖVETKEZŐ ÉV
$("calendarNextYear")?.addEventListener("click", () => {

  calendarYear++;

  renderFishingCalendar();

});


// ==========================================
// PE-CA – VALÓS IDEJŰ IDŐJÁRÁS
// Open-Meteo API
// ==========================================

const WEATHER_STORAGE = "peca_weather_location";

let weatherLocation = null;
let latestWeatherData = null;
let selectedTipSpecies = "";

// ------------------------------------------
// IDŐJÁRÁSI IKONOK
// ------------------------------------------

function getWeatherInfo(code) {

  if (code === 0)
    return { icon: "☀️", text: "Derült idő" };

  if ([1, 2].includes(code))
    return { icon: "🌤️", text: "Enyhén felhős" };

  if (code === 3)
    return { icon: "☁️", text: "Borult idő" };

  if ([45, 48].includes(code))
    return { icon: "🌫️", text: "Ködös idő" };

  if ([51, 53, 55, 56, 57].includes(code))
    return { icon: "🌦️", text: "Szitálás" };

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code))
    return { icon: "🌧️", text: "Esős idő" };

  if ([71, 73, 75, 77, 85, 86].includes(code))
    return { icon: "❄️", text: "Havas idő" };

  if ([95, 96, 99].includes(code))
    return { icon: "⛈️", text: "Zivatar" };

  return { icon: "🌤️", text: "Változó idő" };
}

// ------------------------------------------
// SZÉLIRÁNY
// ------------------------------------------

function getWindDirection(degrees) {

  const directions = [
    "É", "ÉK", "K", "DK",
    "D", "DNy", "Ny", "ÉNy"
  ];

  return directions[
    Math.round(degrees / 45) % 8
  ];
}

// ------------------------------------------
// TELEPÜLÉS KERESÉSE
// ------------------------------------------

async function searchWeatherCity(city) {

  if (!city.trim()) {
    alert("Adj meg egy településnevet!");
    return;
  }

  const message = $("weatherLocationMessage");

  message.textContent = "Település keresése...";

  try {

    const url =
      "https://geocoding-api.open-meteo.com/v1/search?" +
      new URLSearchParams({
        name: city,
        count: 5,
        language: "hu",
        format: "json"
      });

    const response = await fetch(url);

    if (!response.ok)
      throw new Error("A településkeresés nem sikerült.");

    const data = await response.json();

    if (!data.results || !data.results.length) {
      message.textContent = "Nem található ilyen település.";
      return;
    }

    // Ha több találat van, az elsőt használjuk.
    // Később választható találati listát is készíthetünk.
    const result = data.results[0];

    const location = {
      latitude: result.latitude,
      longitude: result.longitude,
      name: result.name,
      country: result.country || ""
    };

    setWeatherLocation(location);

  } catch (error) {

    message.textContent =
      "Hiba történt a település keresésekor.";

    console.error(error);
  }
}

// ------------------------------------------
// GPS HELYMEGHATÁROZÁS
// ------------------------------------------

function getWeatherGPS() {

  const message = $("weatherLocationMessage");

  if (!navigator.geolocation) {

    message.textContent =
      "A böngésző nem támogatja a helymeghatározást.";

    return;
  }

  message.textContent =
    "Helymeghatározás folyamatban...";

  navigator.geolocation.getCurrentPosition(

    async position => {

      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      try {

        const url =
          "https://geocoding-api.open-meteo.com/v1/reverse?" +
          new URLSearchParams({
            latitude,
            longitude,
            language: "hu",
            format: "json"
          });

        const response = await fetch(url);
        const data = await response.json();

        const result = data.results?.[0];

        setWeatherLocation({

          latitude,
          longitude,

          name: result?.name || "Aktuális helyzetem",

          country: result?.country || ""

        });

      } catch {

        setWeatherLocation({

          latitude,
          longitude,

          name: "Aktuális helyzetem",
          country: ""

        });

      }

    },

    error => {

      message.textContent =
        error.code === 1
          ? "A helymeghatározást nem engedélyezted."
          : "Nem sikerült meghatározni a helyzetedet.";

    },

    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 300000
    }

  );
}

// ------------------------------------------
// HELYSZÍN MENTÉSE
// ------------------------------------------

function setWeatherLocation(location) {

  weatherLocation = location;

  localStorage.setItem(
    WEATHER_STORAGE,
    JSON.stringify(location)
  );

  $("weatherLocationMessage").textContent =
    "Kiválasztott helyszín: " + location.name;

  loadWeather();
}

// ------------------------------------------
// IDŐJÁRÁS LEKÉRÉSE
// ------------------------------------------

async function loadWeather() {

  if (!weatherLocation) return;

  const message = $("weatherLocationMessage");

  message.textContent = "Időjárási adatok frissítése...";

  try {

    const params = new URLSearchParams({

      latitude: weatherLocation.latitude,
      longitude: weatherLocation.longitude,

      current: [
        "temperature_2m",
        "relative_humidity_2m",
        "apparent_temperature",
        "precipitation",
        "weather_code",
        "cloud_cover",
        "pressure_msl",
        "wind_speed_10m",
        "wind_direction_10m",
        "uv_index"
      ].join(","),

      hourly: [
        "temperature_2m",
        "precipitation_probability",
        "weather_code"
      ].join(","),

      forecast_days: "2",
      timezone: "auto"

    });

    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?" +
      params
    );

    if (!response.ok)
      throw new Error("Időjárási API hiba.");

    const data = await response.json();

	latestWeatherData = data;

	renderWeather(data);

	renderFishingTip();

    message.textContent =
      "Helyszín: " +
      weatherLocation.name +
      (weatherLocation.country
        ? ", " + weatherLocation.country
        : "");

    $("weatherUpdated").textContent =
      "Utolsó frissítés: " +
      new Date().toLocaleTimeString("hu-HU", {
        hour: "2-digit",
        minute: "2-digit"
      });

  } catch (error) {

    message.textContent =
      "Nem sikerült betölteni az időjárási adatokat.";

    console.error(error);
  }
}

// ------------------------------------------
// IDŐJÁRÁS MEGJELENÍTÉSE
// ------------------------------------------

function renderWeather(data) {

  const current = data.current;

  const weather = getWeatherInfo(
    current.weather_code
  );

  $("weatherLocationName").textContent =
    weatherLocation.name;

  $("weatherTemperature").textContent =
    Math.round(current.temperature_2m) + "°C";

  $("weatherDescription").textContent =
    weather.text;

  $("weatherIcon").textContent =
    weather.icon;

  $("weatherFeelsLike").textContent =
    Math.round(current.apparent_temperature) + "°C";

  $("weatherWind").textContent =
    current.wind_speed_10m + " km/h";

  $("weatherWindDirection").textContent =
    getWindDirection(current.wind_direction_10m);

  $("weatherHumidity").textContent =
    current.relative_humidity_2m + "%";

  $("weatherRain").textContent =
    current.precipitation + " mm";

  $("weatherClouds").textContent =
    current.cloud_cover + "%";

  $("weatherPressure").textContent =
    current.pressure_msl + " hPa";

  $("weatherUV").textContent =
    current.uv_index;

  renderHourlyWeather(data.hourly);
}

// ------------------------------------------
// KÖVETKEZŐ 24 ÓRA
// ------------------------------------------

function renderHourlyWeather(hourly) {

  const container = $("weatherHourly");

  container.innerHTML = "";

  const now = new Date();

  const currentHour = hourly.time.findIndex(time =>
    new Date(time).getTime() >= now.getTime() - 60000
  );

  const start = Math.max(0, currentHour);

  const end = Math.min(
    start + 24,
    hourly.time.length
  );

  for (let i = start; i < end; i++) {

    const weather = getWeatherInfo(
      hourly.weather_code[i]
    );

    const card = document.createElement("div");

    card.className = "weather-hour-card";

    const time = new Date(hourly.time[i]);

    card.innerHTML = `

      <span>
        ${time.toLocaleTimeString("hu-HU", {
          hour: "2-digit",
          minute: "2-digit"
        })}
      </span>

      <strong>${weather.icon}</strong>

      <b>${Math.round(hourly.temperature_2m[i])}°</b>

      <small>
        ${hourly.precipitation_probability[i] ?? 0}%
      </small>

    `;

    container.appendChild(card);
  }
}

// ------------------------------------------
// ESEMÉNYEK
// ------------------------------------------

$("weatherSearchButton").addEventListener(
  "click",
  () => searchWeatherCity($("weatherCity").value)
);

$("weatherCity").addEventListener("keydown", event => {

  if (event.key === "Enter") {
    searchWeatherCity($("weatherCity").value);
  }

});

$("weatherGpsButton").addEventListener(
  "click",
  getWeatherGPS
);

// ------------------------------------------
// IDŐJÁRÁS INDÍTÁSA
// ------------------------------------------

function initWeather() {

  const saved = localStorage.getItem(
    WEATHER_STORAGE
  );

  if (saved) {

    try {

      weatherLocation = JSON.parse(saved);

      loadWeather();

      return;

    } catch {

      localStorage.removeItem(WEATHER_STORAGE);

    }

  }

  // Első használatkor GPS-t kérünk.
  getWeatherGPS();
}

// Automatikus frissítés 15 percenként.
setInterval(() => {

  if (weatherLocation) {
    loadWeather();
  }

}, 15 * 60 * 1000);


// ==========================================
// INDÍTÁS
// ==========================================

ensureCustomProductModal();
renderInventory();
renderShopping();
renderRods();
updateSelectOptions();
renderAssemblies();
renderFishingCalendar();
showPage("homePage", false);
initWeather();