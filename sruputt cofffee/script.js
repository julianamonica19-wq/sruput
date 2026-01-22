const produkData = [
    { id: 1, nama: 'Kopi Signature Latte', harga: 10000, gambar: 'latte.jpeg' },
    { id: 2, nama: 'Sruput Aren Bliss', harga: 12000, gambar: 'aren.jpeg' },
    { id: 3, nama: 'Kopi Tubruk Premium', harga: 15000, gambar: 'tubruk.jpeg' }
    
];

let cart = [];

const produkGrid = document.getElementById('produkGrid');
const cartBadge = document.getElementById('cartBadge');
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');

function renderProduk() {
    produkGrid.innerHTML = '';
    produkData.forEach(p => {
        produkGrid.innerHTML += `
        <div class="produk-card">
            <img src="${p.gambar}">
            <div class="produk-info">
                <h3>${p.nama}</h3>
                <p>Rp ${p.harga.toLocaleString()}</p>
                <button class="btn-add-cart" onclick="addCart(${p.id})">
                    Tambah ke Keranjang
                </button>
            </div>
        </div>`;
    });
}

function addCart(id) {
    const item = produkData.find(p => p.id === id);
    cart.push(item);
    updateCart();
}

function updateCart() {
    cartBadge.textContent = cart.length;
    cartItems.innerHTML = cart.map(i => `<p>${i.nama} - Rp ${i.harga}</p>`).join('');
    const total = cart.reduce((s,i)=>s+i.harga,0);
    cartTotal.textContent = `Rp ${total.toLocaleString()}`;
}

document.getElementById('cartFloat').onclick = () => cartModal.classList.add('active');
document.getElementById('closeCart').onclick = () => cartModal.classList.remove('active');

document.getElementById('btnCheckout').onclick = () => {
    let msg = 'Halo Sruput Coffee ☕%0ASaya ingin memesan:%0A';
    cart.forEach((i,idx)=> {
        msg += `${idx+1}. ${i.nama} - Rp ${i.harga}%0A`;
    });
    window.open(`https://wa.me/6285643834176?text=${msg}`);
};

renderProduk();
