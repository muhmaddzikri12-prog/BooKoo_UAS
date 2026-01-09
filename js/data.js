// js/data.js

// Data awal produk (Ditambah properti 'stock')
const initialProducts = [{
        id: 1,
        name: "Atomic Habits",
        price: 108000,
        desc: "Perubahan kecil yang memberikan hasil luar biasa.",
        image: "img/buku1.jpg",
        stock: 50 // STOK TERSEDIA
    },
    {
        id: 2,
        name: "Harry Potter",
        price: 145000,
        desc: "Petualangan penyihir legendaris di Hogwarts.",
        image: "img/buku2.jpg",
        stock: 25
    },
    {
        id: 3,
        name: "Laut Bercerita",
        price: 115000,
        desc: "Novel sejarah kelam 1998 karya Leila S. Chudori.",
        image: "img/buku3.jpg",
        stock: 12
    },
    {
        id: 4,
        name: "Psychology of Money",
        price: 95000,
        desc: "Pelajaran abadi mengenai kekayaan dan kebahagiaan.",
        image: "img/buku4.jpg",
        stock: 40
    },
    {
        id: 5,
        name: "Bumi Manusia",
        price: 135000,
        desc: "Mahakarya Pramoedya Ananta Toer.",
        image: "img/buku5.jpg",
        stock: 8 // Stok Sedikit
    },
    {
        id: 6,
        name: "Dunia Sophie",
        price: 125000,
        desc: "Novel pengantar sejarah filsafat yang penuh misteri.",
        image: "img/buku6.jpg",
        stock: 15
    },
    {
        id: 7,
        name: "Sherlock Holmes",
        price: 85000,
        desc: "Kumpulan kasus detektif jenius.",
        image: "img/buku7.jpg",
        stock: 30
    },
    {
        id: 8,
        name: "How to Win Friends",
        price: 98000,
        desc: "Seni berinteraksi dengan orang lain demi kesuksesan.",
        image: "img/buku8.jpeg",
        stock: 20
    }
];

// Inisialisasi Data
function initData() {
    // GANTI KEY JADI 'products_stock_v1' AGAR DATA TER-RESET OTOMATIS
    if (!localStorage.getItem('products_stock_v1')) {
        localStorage.setItem('products', JSON.stringify(initialProducts));
        localStorage.setItem('products_stock_v1', 'true');
    }

    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }

    if (!localStorage.getItem('users')) {
        const demoUser = [{ name: "User Demo", email: "user@demo.com", password: "123" }];
        localStorage.setItem('users', JSON.stringify(demoUser));
    }
}

// Format Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
}

// Jalankan
initData();