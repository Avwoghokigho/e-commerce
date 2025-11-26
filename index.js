const date = new Date().getFullYear();
console.log(date);
document.getElementById('year').innerText = date;


function buyItem(productId){
    alert('buying is not possible');
};

const products = [
    {id:1, name:"HP Envy x360", price: 800, category:"laptop",image: "./assets/images/hp envy.jpg"},
    {id:2, name:"HP Pavilion 15", price: 700, category:"laptop",image: "./assets/images/hp pavilion.jpg"},
    {id:3, name:"Apple iphone 14", price: 629, category:"phone",image: "./assets/images/iphone 14.jpg"},
    {id:4, name:"MacBook Air 13", price: 1000, category:"laptop",image: "./assets/images/macbook air 13.jpg"},
    {id:5, name:"Xiaomi Redmi 14", price: 250, category:"phone",image: "./assets/images/redmi 14.jpg"},
    {id:6, name:"Apple MacBook Retina Display", price: 900, category:"laptop",image: "./assets/images/macbook retina display.jpg"},
    {id:7, name:"ET485 Smart watch", price: 40, category:"watch",image: "./assets/images/et485 watch.jpg"},
    {id:8, name:"Dell latitude 7490", price: 250, category:"laptop",image: "./assets/images/dell latitude 7490.jpg"},
    {id:9, name:"Pixel stand (2nd Gen)", price: 79, category:"accessories",image: "./assets/images/pixel stand.jpg"},
    {id:10, name:"Tecno W02 Smart watch", price: 50, category:"watch",image: "./assets/images/techno watch.jpg"},
    {id:11, name:"Samsung galaxy S25", price: 799, category:"phone",image: "./assets/images/samsung galaxy s25.jpg"},
    {id:12, name:"CFIAI Portable Charger Power Bank", price: 25, category:"accessories",image: "./assets/images/power bank.jpg"},
    {id:13, name:"Asus Chromebook flip", price: 400, category:"laptop",image: "./assets/images/asus chromebook flip.jpg"},
    {id:14, name:"OnePlus 8 Pro", price: 450, category:"phone",image: "./assets/images/oneplus 8 pro.jpg"},
    {id:15, name:"KUMI GW6 Smart watch", price: 50, category:"watch",image: "./assets/images/kumi gw6 smart watch.jpg"},
    {id:16, name:"Realme NARZO 80 Pro 5G", price: 330, category:"phone",image: "./assets/images/realme narzo.jpg"},
    {id:17, name:"Adjustable 3-way phone stand", price: 15, category:"accessories",image: "./assets/images/phone stand.jpg"},
    {id:18, name:"TCL 10L", price: 220, category:"phone",image: "./assets/images/tcl 10l.jpg"},
    {id:19, name:"HiFuture Apex Smart watch", price: 60, category:"watch",image: "./assets/images/hifuture watch.jpg"},
    {id:20, name:"VIVO Y19", price: 200, category:"phone",image: "./assets/images/vivo y19.jpg"},
    {id:21, name:"Acer 314 14 inch chromebook", price: 300, category:"laptop",image: "./assets/images/acer 314.jpg"},
    {id:22, name:"Oraimo Charger", price: 20, category:"accessories",image: "./assets/images/oraimo charger.jpg"},
    {id:23, name:"Car Charger(black)", price: 10, category:"accessories",image: "./assets/images/car charger.jpg"},
];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");


renderProducts(products);

const cartIcon = document.getElementById("cart-icon");
const allProducts = document.getElementById("allProducts");
const cartClose = document.getElementById("cart-close");
const cart = document.getElementById("cart");
const cartItems = document.getElementById("cart-items");
const aside = document.getElementById("aside");
const asideClose = document.getElementById("aside-cancel");
const asideOpen = document.getElementById("aside-view");


cartClose.addEventListener("click",()=>{
    allProducts.classList.remove("hide");
    cart.classList.add("hide");
});
cartIcon.addEventListener("click",()=>{
    cart.classList.remove("hide");
    allProducts.classList.add("hide");
});
asideClose.addEventListener("click",()=>{
    aside.style.display="none";
    asideOpen.style.display='block'
});
asideOpen.addEventListener("click",()=>{
    aside.style.display='block';
    asideOpen.style.display='none'
});


function renderProducts(items){
    productList.innerHTML = items.map(p =>`
        <div class="box">
            <img src="${p.image}" alt="dell pc" loading="lazy">
            <span class = "fs-5">${p.name}</span>
            <p><span>$</span>${p.price}</p>
            <button onclick="addToCart(${p.id})" class="btn">Add to cart</button><button onclick="buyItem(${p.id})" class="btn">Buy now</button>
        </div>`).join("");
};

function filterProducts(){
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const minPrice = Number(minPriceInput.value) || 0;
    const maxPrice = Number(maxPriceInput.value) || Infinity;

    const filtered = products.filter(p =>{
        const matchesSearch = p.name.toLowerCase().includes(searchText);
        const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
        const matchesPrize = p.price >= minPrice && p.price <= maxPrice;

        return matchesSearch && matchesCategory && matchesPrize;
    });
    renderProducts(filtered);
};

searchInput.addEventListener("input",filterProducts);
categoryFilter.addEventListener("change",filterProducts);
minPriceInput.addEventListener("input",filterProducts);
maxPriceInput.addEventListener("input",filterProducts);


// CART FUNCTIONALITY


let cartProducts = [];
let totalItems = 0;
let totalPrice = 0;

// const ggg = document.getElementById('ggg')
// const tots = document.createElement('p');
// tots.textContent = totalItems;
// ggg.appendChild(tots);

window.onload = () => {
  const storedProducts = localStorage.getItem("shoppingCartProducts");
  if (storedProducts) {
    items = JSON.parse(storedProducts);
    renderCartList();
  }
};

function saveToLocalStorage() {
  localStorage.setItem("shoppingCartProducts", JSON.stringify(cartProducts));
};

function renderCartList(){
    const cartDisplay = document.getElementById("cart-list");
    const totalCartItemsDisplay = document.getElementById('cart-icon');
    cartDisplay.innerHTML="";

    cartProducts.forEach(item => {
        // cartDisplay.innerHTML=`
        // <div class="cart-item">
        //     <h4>${item.name}</h4>
        //     <p>${item.price}</p>
        //     <button onclick = "buyItem(${item.id})">Buy Now</button>
        //     <button onclick = "removeFromCart(${item.id})">Delete</button>
        // </div>`
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('cart-item');

        const itemName = document.createElement('h4');
        itemName.textContent = item.name;

        const itemPrice = document.createElement('p');
        itemPrice.textContent = `$ ${item.price}`;

        const buyButton = document.createElement('button');
        buyButton.textContent = 'Buy now';
        buyButton.classList.add('btn');
        buyButton.onclick = () => buyItem(item.id);

        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';
        removeButton.classList.add('btn');
        removeButton.onclick = () => removeFromCart(item.id);

        itemDiv.appendChild(itemName);
        itemDiv.appendChild(itemPrice);
        itemDiv.appendChild(buyButton);
        itemDiv.appendChild(removeButton);
        cartDisplay.appendChild(itemDiv);
    });

    const totalDiv = document.createElement('div');
    totalDiv.textContent = `Total Items: ${totalItems}`;
    const totalP = document.createElement('p');
    totalP.textContent = `Total Price: $${totalPrice}`;
    cartDisplay.appendChild(totalDiv);
    cartDisplay.appendChild(totalP);
    const totalI = document.createElement('p');
    totalI.textContent = totalItems;
    totalI.classList.add('total')
    totalCartItemsDisplay.appendChild(totalI);


};
function addToCart(productId){
    const product = products.find(p => p.id === productId);
    if(!product) return;

    const exists = cartProducts.some(item => item.id === productId);
    if(!exists){
        cartProducts.push({...product})
    };

    updateCartTotals();
    saveToLocalStorage();
    renderCartList();
    console.log(cartProducts,cartProducts.length,totalPrice);
};

function removeFromCart(productId){
    cartProducts = cartProducts.filter(item => item.id !== productId);
    updateCartTotals();
    saveToLocalStorage();
    renderCartList();
};

function updateCartTotals(){
    totalItems = cartProducts.length;
    totalPrice = cartProducts.reduce((sum,item) => sum + item.price,0);
};
console.log(cartProducts,totalItems,totalPrice);

// const tots = document.getElementsByClassName('cartTotal');
//     tots.textContent = `i: ${totalItems}`;