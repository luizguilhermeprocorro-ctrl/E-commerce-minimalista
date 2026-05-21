const products = [
    {
        id: 1,
        name: "Camiseta minimalista",
        price: 99.90,
        category: "Camisetas",
        image: "/IMG/camiseta.png",
    },
    {
        id: 2,
        name: "Calça jeans",
        price: 129.90,
        category: "Calças",
        image: "/IMG/calca.png",
    },
    {
        id: 3,
        name: "Tênis casual",
        price: 179.90,
        category: "Tênis",
        image: "/IMG/tenis-casual.webp",
    },
    {
        id: 4,
        name: "Moletom Oversized",
        price: 259.90,
        category: "Casacos",
        image: "/IMG/moletom.webp",
    },
    {
        id: 5,
        name: "Mochila Roll-top",
        price: 229.90,
        category: "Acessórios",
        image: "/IMG/mochila-roll-top.webp",
    },
    {
        id: 6,
        name: "Boné Snapback",
        price: 89.90,
        category: "Acessórios",
        image: "/IMG/bone-snapback.jpg",
    }


]

const cards = document.getElementById('cards')
const cartCounter = document.getElementById('cart-counter')
const totalValue = document.getElementById('total-value')

let cart = []

function updateCartCounter() {
    let totalItems = 0
    cart.forEach((product) => {
        totalItems += product.quantity
    })

    cartCounter.innerHTML = `(${totalItems})`
}

function renderProduct() {
    const htmlOfProducts = products.map((product) => {
        return `
            <div class="card" style="width: 18rem;">
                <img src="${product.image}" class="card-img-top" alt="${product.name}">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">R$ ${product.price.toFixed(2)}</p>
                    <button onclick="addToCart(${product.id})" class="btn btn-primary">Adicionar ao carrinho</button>
                </div>
            </div>
        `
    }).join("")

    cards.innerHTML = htmlOfProducts
}

function renderCart() {
    const itemsCart = document.getElementById('itens-carrinho')
    const htmlOfCart = cart.map((product) => {
        return `
            <div class="d-flex align-items-center mb-3 border-bottom pb-2">
                <img src="${product.image}" alt="${product.name}" style="width: 60px; height: 60px; object-fit: cover;" class="me-3 rounded">
                <div>
                    <h5 class="mb-0 fs-6">${product.name}</h5>
                    <p class="mb-0 text-muted">R$ ${product.price.toFixed(2)} | Qtd: ${product.quantity}</p>
                    <button class="btn btn-sm btn-outline-danger"onclick="deleteProduct(${product.id})">Retirar</button>
                </div>
            </div>
        `
    }).join("")

    itemsCart.innerHTML = htmlOfCart
}

function calculateTotal() {
    let accumulatedTotal = 0
    cart.forEach(product => {
        accumulatedTotal += product.price * product.quantity
    });

    totalValue.innerHTML = `R$ ${accumulatedTotal.toFixed(2)}`
}

function addToCart(id) {
    const itemInCart = cart.find((product) => product.id === id);

    if (itemInCart) {
        itemInCart.quantity++
    } else {
        const productfound = products.find((product) => product.id === id)
        productfound.quantity = 1
        cart.push(productfound)
    }

    let totalItems = 0
    cart.forEach((product) => {
        totalItems += product.quantity
    })
    cartCounter.innerHTML = `(${totalItems})`
    console.log("Conteúdo atual do carrinho:", cart)
    calculateTotal()
    renderCart()
}

renderProduct()

function deleteProduct(id){
    const index = cart.findIndex((product) => {
        if(id === product.id){
            return true
        }
    })
    
    if(cart[index].quantity > 1){
        cart[index].quantity--
    } else {
        cart.splice(index, 1)
    }
    
    renderCart()
    calculateTotal()
    updateCartCounter()
}
