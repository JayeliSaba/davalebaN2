const quantityElement = document.getElementById("quantity");
const plusButton = document.getElementById("increase");
const minusButton = document.getElementById("decrease");

const menuBtn = document.getElementById("menu-btn");
const sidebar = document.getElementById("sidebar");
const closeSidebarBtn = document.getElementById("closeSidebar");
const wrapper = document.getElementById("wrapper");

const cartBtn = document.getElementById("cartBtn")
const cartWindow = document.getElementById("cartWindow")
const addedProducts = document.getElementById("addedProducts")
const productPriceP = document.getElementById("productPrice")

const removeFromCart = document.getElementById("removeFromCart")
const productFound = document.getElementById("productFound")
const productNotFound = document.getElementById("productNotFound")
const cartAddBtn = document.getElementById("add-to-cart");
let quantity = 0;
let cartIsOpen = false;




function displayCart() {
    if (quantity > 0) {
        productNotFound.style.display = 'none'
        productFound.style.display = 'flex'

        productPriceP.textContent = `$125.00 X ${quantity} $${quantity * 125}`
    } else {
        productFound.style.display = 'flex'
        productNotFound.style.display = 'none'
    }
}

cartAddBtn.addEventListener("click", displayCart)

removeFromCart.addEventListener("click", () => {
    productFound.style.display = 'none'
    productNotFound.style.display = 'block'
})

plusButton.addEventListener("click", () => {
    quantity++;
    quantityElement.value = quantity;
});

minusButton.addEventListener("click", () => {
    if(quantity <= 0) {
        quantity = 0;
        return
    } 

    quantity--;
    quantityElement.value = quantity;
});

menuBtn.addEventListener("click", () => {
    sidebar.style.display = "block"
})

closeSidebarBtn.addEventListener("click", () => {
    sidebar.style.display = "none"
})

cartBtn.addEventListener("click", () => {
    if(cartIsOpen === false) {
        cartWindow.style.display = 'block'
    } else {
        cartWindow.style.display = 'none'
    }

    cartIsOpen = !cartIsOpen;
})