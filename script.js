
// ===================================
// DATA PRODUK BLUEWEAR STORE
// ===================================

const products = [
    {
        id: 1,
        name: "Keychain anjing dub",
        category: "Keychain",
        price: 50000,
        description: "3D printing (PLA).",
        image: "aset/product_rutdab.jpeg"
    }
];


// ===================================
// PENGATURAN WHATSAPP
// ===================================

// Ganti dengan nomor WhatsApp toko kamu.
// Gunakan kode negara Indonesia 62.
// Jangan gunakan angka 0 di awal nomor.

const whatsappNumber = "6287896384272";


// ===================================
// MENAMPILKAN PRODUK
// ===================================

const productList = document.getElementById("productList");

function displayProducts(productData) {

    productList.innerHTML = "";

    const emptyMessage = document.getElementById("emptyMessage");

    emptyMessage.hidden = productData.length !== 0;

    productData.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="product-price">
                    ${formatRupiah(product.price)}
                </div>

                <button
                    class="order-button"
                    onclick="orderProduct(${product.id})"
                >
                    Pesan Sekarang
                </button>

            </div>
        `;

        productList.appendChild(card);

    });

}


// ===================================
// FORMAT HARGA RUPIAH
// ===================================

function formatRupiah(price) {

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(price);

}


// ===================================
// PENCARIAN PRODUK
// ===================================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {

    const keyword = this.value.toLowerCase();

    const filteredProducts = products.filter(product => {

        return product.name.toLowerCase().includes(keyword) ||
               product.category.toLowerCase().includes(keyword);

    });

    displayProducts(filteredProducts);

});


// ===================================
// FILTER KATEGORI
// ===================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Menghapus status aktif dari semua tombol
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Memberikan status aktif pada tombol pilihan
        this.classList.add("active");

        const category = this.dataset.category;

        // Reset pencarian
        searchInput.value = "";

        if (category === "Semua") {

            displayProducts(products);

        } else {

            const filteredProducts = products.filter(product => {
                return product.category === category;
            });

            displayProducts(filteredProducts);

        }

    });

});


// ===================================
// PESAN PRODUK MELALUI WHATSAPP
// ===================================

function orderProduct(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) {
        return;
    }

    const message = `
Halo BLUEWEAR STORE!

Saya ingin memesan produk berikut:

Nama Produk: ${product.name}
Kategori: ${product.category}
Harga: ${formatRupiah(product.price)}

Apakah produk ini masih tersedia?

Terima kasih.
    `;

    const whatsappURL =
        "https://wa.me/message/TN4BOVKTGLEJA1" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

}


// ===================================
// MENAMPILKAN PRODUK SAAT WEBSITE DIBUKA
// ===================================

displayProducts(products);
