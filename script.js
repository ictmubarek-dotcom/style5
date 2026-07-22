// ==========================================
// MENU DATA
// ==========================================
const menuItems = [
    {
        categoryKey: "foods",
        name: { en: "Traditional Doro Tibs", am: "የዶሮ ጥብስ" },
        description: { en: "Tender cubed chicken sautéed with onions, garlic, and rosemary.", am: "በቀይ ሽንኩርት እና በቅቤ የተጠበሰ የዶሮ ጥብስ።" },
        ingredients: { en: "Chicken, Onion, Garlic, Berbere, Butter", am: "ዶሮ፣ ሽንኩርት፣ ነጭ ሽንኩርት፣ በርበሬ፣ ቅቤ" },
        price: "250 ETB",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80",
        isSpecial: false
    },
    {
        categoryKey: "drinks",
        name: { en: "Fresh Mango Juice", am: "የማንጎ ጭማቂ" },
        description: { en: "100% pure organic seasonal fresh mango blended smooth.", am: "100 በመቶ ንጹህና ትኩስ የማንጎ ጭማቂ።" },
        ingredients: { en: "Fresh Mango, Ice, Natural Sugar", am: "ትኩስ ማንጎ፣ በረዶ፣ ተፈጥሯዊ ስኳር" },
        price: "90 ETB",
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=500&q=80",
        isSpecial: false
    },
    {
        categoryKey: "fast foods",
        name: { en: "Mesob Special Burger", am: "የሜሶብ ልዩ በርገር" },
        description: { en: "Juicy flame-grilled beef patty loaded with melted cheese.", am: "በቺዝ የተሞላ ልዩ የስጋ በርገር።" },
        ingredients: { en: "Bread, Beef Patty, Cheese, Salad, Special Sauce", am: "ፓን፣ የስጋ ፍርር፣ ቺዝ፣ ሰላጣ፣ ልዩ ሾርባ" },
        price: "180 ETB",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80",
        isSpecial: false
    },
    {
        categoryKey: "specials",
        name: { en: "Chef's Royal Combo Platter", am: "የሼፍል ልዩ የቤተሰብ ፍርፍር" },
        description: { en: "An ultimate selection of our finest chef creations served with special sauce.", am: "በልዩ አሰራር የተዘጋጀ የቤተሰብ እና የልዩ እንግዶች ምርጥ ምርጫ።" },
        ingredients: { en: "Assorted Special Meats, Eggs, Special Spices", am: "ልዩ የተመረጡ ስጋዎች፣ እንቁላል፣ ልዩ ቅመማ ቅመሞች" },
        price: "450 ETB",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=500&q=80",
        isSpecial: true
    },
    {
        categoryKey: "specials",
        name: { en: "Mesob Signature Coffee Mix", am: "የሜሶብ ልዩ የቡና ቅልቅል" },
        description: { en: "A secret blend of Ethiopian highland coffee with aromatic spices.", am: "ልዩ መዓዛ ባላቸው ቅመሞች የተዋሃደ የኢትዮጵያ ባህላዊ ልዩ ቡና።" },
        ingredients: { en: "Highland Coffee Beans, Traditional Spices", am: "የከፍተኛ ቦታ የቡና ፍሬዎች፣ ባህላዊ ቅመሞች" },
        price: "100 ETB",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80",
        isSpecial: true
    }
];

const categories = [
    { key: "all", en: "All", am: "ሁሉም" },
    { key: "foods", en: "Foods", am: "ምግቦች" },
    { key: "drinks", en: "Drinks", am: "መጠጦች" },
    { key: "fast foods", en: "Fast Foods", am: "ፈጣን ምግቦች" },
    { key: "specials", en: "Specials", am: "ልዩ ምግቦች" }
];

let currentLang = "en";
let currentActiveCategory = "all";
let searchQuery = "";

// DOM Elements
const categoryContainer = document.getElementById("category-container");
const menuGrid = document.getElementById("menu-grid");
const foodModal = document.getElementById("food-modal");
const closeModalBtn = document.getElementById("close-modal");
const themeToggle = document.getElementById("theme-toggle");
const langToggle = document.getElementById("lang-toggle");
const searchInput = document.getElementById("search-input");
const orderBtn = document.getElementById("order-btn");

// Modal Elements
const modalImg = document.getElementById("modal-img");
const modalName = document.getElementById("modal-name");
const modalDesc = document.getElementById("modal-desc");
const modalIngredients = document.getElementById("modal-ingredients");
const modalPrice = document.getElementById("modal-price");

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
    renderCategories();
    renderMenu(menuItems);
    setupThemeToggle();
    setupLangToggle();
    setupSearch();
    setupOrderButton();
});

// Ripple Effect
function createRipple(event) {
    const element = event.currentTarget;
    const existingRipple = element.querySelector(".ripple-element");
    if (existingRipple) existingRipple.remove();

    const circle = document.createElement("span");
    const diameter = Math.max(element.clientWidth, element.clientHeight);
    const radius = diameter / 2;
    const rect = element.getBoundingClientRect();

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - rect.left - radius}px`;
    circle.style.top = `${event.clientY - rect.top - radius}px`;
    circle.className = "ripple-element";

    element.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
}

// Render Categories Chips
function renderCategories() {
    categoryContainer.innerHTML = "";
    categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = `cat-chip ${cat.key === currentActiveCategory ? "active" : ""}`;
        btn.textContent = cat[currentLang];
        
        btn.addEventListener("click", (e) => {
            createRipple(e);
            document.querySelectorAll(".cat-chip").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentActiveCategory = cat.key;
            filterAndRender();
        });
        categoryContainer.appendChild(btn);
    });
}

// Search Filter Setup
function setupSearch() {
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        filterAndRender();
    });
}

// Filter and Render Logic
function filterAndRender() {
    let items = menuItems;

    if (currentActiveCategory !== "all") {
        items = items.filter(item => item.categoryKey === currentActiveCategory);
    }

    if (searchQuery !== "") {
        items = items.filter(item => 
            item.name.en.toLowerCase().includes(searchQuery) ||
            item.name.am.toLowerCase().includes(searchQuery) ||
            item.description.en.toLowerCase().includes(searchQuery) ||
            item.description.am.toLowerCase().includes(searchQuery)
        );
    }

    renderMenu(items);
}

// Render Menu Grid
function renderMenu(items) {
    menuGrid.innerHTML = "";
    if(items.length === 0) {
        menuGrid.innerHTML = `<p style="text-align:center; color:var(--text-muted); grid-column: span 2; padding: 40px; font-size:0.9rem;">${currentLang === 'am' ? 'ምንም እቃዎች አልተገኙም።' : 'No items found.'}</p>`;
        return;
    }
    
    items.forEach(item => {
        const card = document.createElement("div");
        card.className = `menu-card ${item.isSpecial ? 'special-card' : ''}`;
        
        card.innerHTML = `
            <div class="card-img-wrap">
                <img src="${item.image}" alt="${item.name[currentLang]}" class="card-img">
            </div>
            <div class="card-content">
                <div class="card-title">${item.name[currentLang]}</div>
                <p class="card-desc">${item.description[currentLang]}</p>
                <div class="card-footer">
                    <span class="card-price">${item.price}</span>
                    <div class="card-plus"><i class="fa-solid fa-plus"></i></div>
                </div>
            </div>
        `;

        card.addEventListener("click", (e) => {
            createRipple(e);
            openModal(item);
        });

        menuGrid.appendChild(card);
    });
}

// Open Modal
function openModal(item) {
    modalImg.src = item.image;
    modalName.textContent = item.name[currentLang];
    modalDesc.textContent = item.description[currentLang];
    modalIngredients.textContent = item.ingredients[currentLang];
    modalPrice.textContent = item.price;
    foodModal.classList.add("open");
}

// Close Modal
closeModalBtn.addEventListener("click", () => foodModal.classList.remove("open"));
foodModal.addEventListener("click", (e) => {
    if (e.target === foodModal) foodModal.classList.remove("open");
});

// Theme Toggle
function setupThemeToggle() {
    const htmlEl = document.documentElement;
    const icon = themeToggle.querySelector("i");

    themeToggle.addEventListener("click", (e) => {
        createRipple(e);
        if (htmlEl.getAttribute("data-theme") === "dark") {
            htmlEl.setAttribute("data-theme", "light");
            icon.className = "fa-solid fa-sun";
        } else {
            htmlEl.setAttribute("data-theme", "dark");
            icon.className = "fa-solid fa-moon";
        }
    });
}

// Language Toggle
function setupLangToggle() {
    langToggle.addEventListener("click", (e) => {
        createRipple(e);
        currentLang = currentLang === "en" ? "am" : "en";
        langToggle.textContent = currentLang === "en" ? "አማ" : "EN";

        searchInput.placeholder = searchInput.dataset[`${currentLang}Placeholder`];

        document.querySelectorAll("[data-en]").forEach(el => {
            if (el.dataset[currentLang]) {
                el.textContent = el.dataset[currentLang];
            }
        });

        renderCategories();
        filterAndRender();
    });
}

// Order Button Phone Call Action
function setupOrderButton() {
    if (orderBtn) {
        orderBtn.addEventListener("click", (e) => {
            createRipple(e);
            window.location.href = "tel:0970550916";
        });
    }
}