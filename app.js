window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    if (!loader) return;

    const minimumLoadingTime = 2500;
    const startTime = performance.now();

    function hideLoader() {
        const elapsed = performance.now() - startTime;
        const remaining = Math.max(0, minimumLoadingTime - elapsed);

        setTimeout(function () {
            loader.style.transition = "opacity 0.7s ease";
            loader.style.opacity = "0";

            setTimeout(function () {
                loader.style.display = "none";
            }, 700);
        }, remaining);
    }

    hideLoader();
});
const products = [
    {
        name: "چاپ یک‌رو جدول ضرب",
        price: 700000,
        image: "image/product-1.jpg",
        description: "سایز70×50 "
    },
    {
        name: "چاپ یک‌رو اعداد ۱ تا ۱۰۰",
        price: 700000,
        image: "image/product-2.jpg",
        description: "سایز70×50 "
    },
    {
        name: "چاپ یک‌رو جدول دوستی ترکیب نشانه‌ها و صداها",
        price: 700000,
        image: "image/product-3.jpg",
        description: "سایز70×50 "
    },
    {
        name: "چاپ یک‌رو الفبای فارسی شکل‌دار",
        price: 700000,
        image: "image/product-4.jpg",
        description: "سایز70×50 "
    },
    {
    name: "ضرب تمرینی ستونی",
    price: 900000,
    image: "image/product-5.jpg",
    description: "سایز70×50  | چاپ UV",
    size: "50x70-uv"
},
{
    name: "جدول دوستی تمرینی",
    price: 900000,
    image: "image/product-6.jpg",
    description: "سایز70×50  | چاپ UV",
    size: "50x70-uv"
},
{
    name: "ضرب تمرینی مربعی",
    price: 900000,
    image: "image/product-7.jpg",
    description: "سایز70×50  | چاپ UV",
    size: "50x70-uv"
},
{
    name: "آموزش زمان و ساعت",
    price: 900000,
    image: "image/product-8.jpg",
    description: "سایز70×50  | چاپ UV",
    size: "50x70-uv"
},
{
    name: "برنامه هفتگی",
    price: 900000,
    image: "image/product-9.jpg",
    description: "سایز70×50  | چاپ UV",
    size: "50x70-uv"
},
{
    name: "آناتومی بدن انسان",
    price: 900000,
    image: "image/Product-10.jpg",
    description: "سایز70×50  | چاپ UV",
    size: "50x70-uv"
},
{
    name: "بدن من",
    price: 900000,
    image: "image/product-11.jpg",
    description: "سایز70×50  | چاپ UV",
    size: "50x70-uv"
},
{
    name: "محیط و مساحت اشکال هندسی",
    price: 900000,
    image: "image/product-12.jpg",
    description: "سایز70×50  | چاپ UV",
    size: "50x70-uv"
},
{
    name: "نقشه جهان",
    price: 900000,
    image: "image/product-13.jpg",
    description: "سایز70×50  | چاپ UV",
    size: "50x70-uv"
},
{
    name: "نقشه ایران",
    price: 900000,
    image: "image/product-14.jpg",
    description: "سایز70×50  | چاپ UV",
    size: "50x70-uv"
},
    {
        name: "حساب آموز پایه اول وایت بردی",
        price: 350000,
        image: "image/product-15.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "حساب آموز پایه دوم وایت بردی",
        price: 350000,
        image: "image/product-16.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "حساب آموز پایه چهارم و پنجم وایت بردی",
        price: 350000,
        image: "image/product-17.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "حساب آموز پایه سوم وایت بردی",
        price: 350000,
        image: "image/product-18.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "حساب آموز پایه اول (افقی) وایت بردی",
        price: 350000,
        image: "image/product-19.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "حساب آموز پایه اول (عمودی) وایت بردی",
        price: 350000,
        image: "image/product-20.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "حساب آموز پایه چهارم و پنجم وایت بردی",
        price: 350000,
        image: "image/product-21.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "حساب آموز پایه سوم وایت بردی",
        price: 350000,
        image: "image/product-22.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "آموزش اعداد وایت بردی",
        price: 350000,
        image: "image/product-23.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "تمرین ضرب و تقسیم وایت بردی",
        price: 350000,
        image: "image/product-24.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "آموزش زمان و ساعت وایت بردی",
        price: 350000,
        image: "image/product-25.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "آموزش ضرب و تقسیم",
        price: 350000,
        image: "image/product-26.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "محیط و مساحت اشکال هندسی",
        price: 350000,
        image: "image/product-27.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "الفبای فارسی و انگلیسی",
        price: 350000,
        image: "image/product-28.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "آموزش جمع و تفریق",
        price: 350000,
        image: "image/product-29.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "اعداد همراه با ساعت و محور",
        price: 350000,
        image: "image/product-30.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
        name: "جدول دوستی و تمرینی وایت بردی",
        price: 350000,
        image: "image/product-31.jpg",
        description: "سایز 29×21 | دورو چاپ وایت بردی"
    },
    {
    name: "الفبای فارسی شکل و صداها",
    description: "سایز 42×30  | یک‌روچاپ",
    price: 350000,
    image: "image/product-32.jpg",
    size: "30x42"
},
{
    name: "جدول دوستی ترکیب و نشانه ها و صداها",
    description: "سایز 42×30  | یک‌روچاپ",
    price: 350000,
    image: "image/product-33.jpg",
    size: "30x42"
},
{
    name: "جدول ضرب حیوانات",
    description: "سایز 42×30  | یک‌روچاپ",
    price: 350000,
    image: "image/product-34.jpg",
    size: "30x42"
},
{
    name: "جدول ضرب",
    description: "سایز 42×30  | یک‌روچاپ",
    price: 350000,
    image: "image/product-35.jpg",
    size: "30x42"
},
{
    name: "فلش کارت اعداد ۰ تا ۹ فارسی و دیجیتال",
    description: "فلش کارت آموزشی",
    price: 800000,
    image: "image/product-36.jpg",
    size: "other"
},
{
    name: "فلش کارت الفبای فارسی",
    description: "فلش کارت آموزشی",
    price: 500000,
    image: "image/product-37.jpg",
    size: "other"
},
{
    name: "دفترچه کوچک ضرب",
    description: " ۱/۱۶",
    price: 600000,
    image: "image/product-38.jpg",
    size: "other"
},
{
    name: "دفترچه کوچک الفبا",
    description: " ۱/۱۶",
    price: 600000,
    image: "image/product-39.jpg",
    size: "other"
},
{
    name: "دفترچه بزرگ ضرب",
    description: " ۱/۸",
    price: 850000,
    image: "image/product-40.jpg",
    size: "other"
},
{
    name: "دفترچه بزرگ دوستی",
    description: " ۱/۸",
    price: 850000,
    image: "image/product-41.jpg",
    size: "other"
},
{
    name: "دفترچه بزرگ الفبا",
    description: " ۱/۸",
    price: 850000,
    image: "image/product-42.jpg",
    size: "other"
},
{
    name: "استیکر سایز A4",
    description: "سایز A4",
    price: 200000,
    image: "image/product.43.jpg",
    size: "other"
}
];
products.forEach(product => {
    product.image = product.image
        .replace(/^image\//, "")
        .replace(/^Product-/, "product-")
        .replace(/^product\.43\.jpg$/, "product-43.jpg");
});
if (productsGrid) {
    productsGrid.innerHTML = products.map((product, index) => `
  <article class="product-card" data-size="${product.size || (index < 14 ? "50x70" : "21x29")}">
            <img
                class="product-image"
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>

                <strong class="product-price">
                    ${product.price.toLocaleString("fa-IR")} ریال
                </strong>

                <label class="quantity-label" for="quantity-${index}">
                    تعداد
                </label>

<select class="quantity-select" id="quantity-${index}">
    ${[ 20, 30, 40, 50, 100, 200, 300, 400, 500].map(n =>
        `<option value="${n}">${n.toLocaleString("fa-IR")} عدد</option>`
    ).join("")}
</select>

                <button
                    class="add-to-cart"
                    data-index="${index}"
                    type="button"
                >
                    افزودن به سبد خرید
                </button>
            </div>
        </article>
    `).join("");
}
const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");

document.addEventListener("click", function (event) {
    const clickedImage = event.target.closest(".product-image");

    if (clickedImage) {
        modalImage.src = clickedImage.src;
        imageModal.style.display = "flex";
    }
});

closeModal.addEventListener("click", function () {
    imageModal.style.display = "none";
});

imageModal.addEventListener("click", function (event) {
    if (event.target === imageModal) {
        imageModal.style.display = "none";
    }
});
const cart = [];

const cartPanel = document.getElementById("cartPanel");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const closeCart = document.getElementById("closeCart");
const checkoutBtn = document.getElementById("checkoutBtn");

// نمایش محصولات و محاسبه مجموع قیمت
function renderCart() {
    if (!cartItems) return;
if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart-message">سبد خرید خالی است!</p>';
    if (cartTotal) cartTotal.textContent = "۰ ریال";

    const emptyCount = document.getElementById("bottomCartCount");
    if (emptyCount) emptyCount.textContent = "۰";

    return;
}
    cartItems.innerHTML = "";

    let total = 0;
    let totalQuantity = 0;

    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;

        total += subtotal;
        totalQuantity += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        row.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>تعداد: ${item.quantity} عدد</p>
                <strong>${subtotal.toLocaleString("fa-IR")} ریال</strong>
            </div>
            <button type="button" class="remove-cart-item"
                data-remove="${index}">حذف</button>
        `;

        cartItems.appendChild(row);
    });

    if (cartTotal) {
        cartTotal.textContent = total.toLocaleString("fa-IR") + " ریال";
    }

    const count = document.getElementById("bottomCartCount");

    if (count) {
        count.textContent = totalQuantity.toLocaleString("fa-IR");
    }
}

// افزودن محصول به سبد خرید
productsGrid?.addEventListener("click", function(event) {
    const button = event.target.closest(".add-to-cart");
    if (!button) return;

    const index = Number(button.dataset.index);
    const product = products[index];
    const select = document.getElementById(`quantity-${index}`);

    if (!product || !select) return;

    const quantity = Number(select.value);
    const existing = cart.find(item => item.index === index);

    if (existing) {
        existing.quantity = quantity;
    } else {
        cart.push({
            ...product,
            index,
            quantity
        });
    }

    renderCart();

    alert("محصول به سبد خرید اضافه شد!");
});

// باز کردن سبد خرید از نوار پایین
document.getElementById("bottomCart")?.addEventListener("click", function () {
    homePage.hidden = true;
    aboutPage.hidden = true;
    productsPage.hidden = true;
    cartPanel.hidden = false;

    document.querySelectorAll(".bottom-nav .nav-item").forEach(item => {
        item.classList.remove("active");
    });

    this.classList.add("active");

    renderCart();

    window.scrollTo({ top: 0, behavior: "smooth" });
});
// بستن سبد خرید
closeCart?.addEventListener("click", function() {
    if (cartPanel) {
        cartPanel.hidden = true;
    }
});

// حذف محصول از سبد خرید
cartItems?.addEventListener("click", function(event) {
    const button = event.target.closest("[data-remove]");
    if (!button) return;

    cart.splice(Number(button.dataset.remove), 1);
    renderCart();
});

// نمایش فرم مشخصات مشتری
checkoutBtn?.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("سبد خرید خالی است!");
        return;
    }

    const orderForm = document.getElementById("customerOrderForm");

    if (orderForm) {
        orderForm.hidden = false;
        orderForm.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
});

// ساخت متن سفارش
function createOrderMessage() {
    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();

    if (!name) {
        alert("لطفاً نام خود را وارد کنید.");
        return null;
    }

    if (!/^09\d{9}$/.test(phone)) {
        alert("لطفاً شماره موبایل معتبر وارد کنید.");
        return null;
    }

    let total = 0;

    let message = `سلام، سفارش جدید از سایت PIXEL\n\n`;
    message += `نام مشتری: ${name}\n`;
    message += `شماره تماس: ${phone}\n\n`;
    message += `🛒 محصولات سفارش:\n`;

    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        message += `\n${index + 1}. ${item.name}\n`;
        message += `توضیحات: ${item.description || "ندارد"}\n`;
        message += `تعداد: ${item.quantity}\n`;
        message += `قیمت واحد: ${item.price.toLocaleString("fa-IR")} ریال\n`;
        message += `قیمت کل: ${subtotal.toLocaleString("fa-IR")} ریال\n`;
    });

    message += `\nمبلغ نهایی: ${total.toLocaleString("fa-IR")} ریال`;
    message += `\n\nاین سفارش از سایت PIXEL ثبت شده است.`;

    return message;
}

// ارسال سفارش در واتساپ
document.getElementById("sendWhatsApp")?.addEventListener("click", function() {
    const message = createOrderMessage();
    if (!message) return;

    const url = "https://wa.me/989128386208?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
});

// ارسال سفارش در تلگرام
document.getElementById("sendTelegram")?.addEventListener("click", function() {
    const message = createOrderMessage();
    if (!message) return;

    const url = "https://t.me/share/url?url=&text=" + encodeURIComponent(message);
    window.open(url, "_blank");
});



   

// به‌روزرسانی اولیه سبد
renderCart();
const productsPage = document.getElementById("productsPage");
const aboutPage = document.getElementById("about");

document.querySelectorAll(".bottom-nav a.nav-item").forEach(link => {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const target = this.getAttribute("href");

homePage.hidden = target !== "#homePage";
productsPage.hidden = target !== "#productsPage";
aboutPage.hidden = target !== "#about";
cartPanel.hidden = true;

        document.querySelectorAll(".bottom-nav .nav-item").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const emptyMessage = document.getElementById("emptyMessage");

const sizeSelect = document.getElementById("sizeSelect");

function searchProducts() {
    if (!productsGrid) return;

    const searchText = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const selectedSize = sizeSelect?.value || "all";

    // اگر جست‌وجو شروع شد، صفحه محصولات نمایش داده شود
    if (searchText && homePage && productsPage) {
        homePage.hidden = true;
        productsPage.hidden = false;

        document.querySelectorAll(".bottom-nav .nav-item").forEach(item => {
            item.classList.remove("active");
        });

        document.querySelector(
            '.bottom-nav a[href="#productsPage"]'
        )?.classList.add("active");
    }

    let found = 0;

    Array.from(productsGrid.children).forEach(card => {
        const matchesSearch = card.textContent
            .toLowerCase()
            .includes(searchText);

        const matchesSize =
            selectedSize === "all" ||
            card.dataset.size === selectedSize;

        const showCard = matchesSearch && matchesSize;

        card.style.display = showCard ? "" : "none";

        if (showCard) found++;
    });

    if (emptyMessage) {
        emptyMessage.hidden = found > 0;
    }
}

// جست‌وجو
searchBtn?.addEventListener("click", searchProducts);

searchInput?.addEventListener("input", searchProducts);

searchInput?.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchProducts();
    }
});

// انتخاب ابعاد
sizeSelect?.addEventListener("change", searchProducts);
