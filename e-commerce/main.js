const products = [
            { id: 1, name: "hp laptop", price: 79.99, image: "images/hp laptop.jpg" },
            { id: 2, name: "iphone xmas", price: 199.99, image: "images/iphone xmas.jpg" },
            { id: 3, name: "iphone17", price: 999.99, image: "images/iphone17.jpg" },
            { id: 4, name: "laptop", price: 449.99, image: "images/laptop.jpg" },
            { id: 5, name: "speaker", price: 329.99, image: "images/speaker.jpg" },
            { id: 6, name: "washing machine", price: 499.99, image: "images/washing machine.jpg" }
        ];
        // cart array to store itmes
        let cart =[];
        // Display products
        function displayProducts() {
            const grid = document.getElementById('productsGrid');
            grid.innerHTML = products.map(product =>`
                <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                   Add to Cart
                </button>
                </div>
                `).join('');

        }
        // Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    updateCart();
}
        // Remove item from cart
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
        }
        //update cart display
        function updateCart() {
            const cartCount = document.getElementById('cartCount');
             const cartItems = document.getElementById('cartItems');
              const cartTotal = document.getElementById('cartTotal');
            
              // Update cart count
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;

            // update cart items 
            if (cart.length===0) {
                cartItems.innerHTML='<div class="empty-cart">Your cart is empty</div>';
             } else{
                cartItems.innerHTML = cart.map(item=>`
                    <div class="cart-item">
                    <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                    `).join('');
             }
             //update total
             const total = cart.reduce ((sum, item)=> sum + (item.price * item.quantity), 0) ;
             cartTotal. textContent = `${total.toFixed(2)}`;
             }
             // Toggle cart sidebar
             function toggleCart() {
                const sidebar = document.getElementById('cartSidebar');
                const overlay = document.getElementById('overlay');
                sidebar.classList.toggle('open');
                overlay.classList.toggle('active');
             }
             // Checkout function
             function checkout(){
                if( cart. length===0) {
                    alert('Your cart is empty');
                    return;

                }
                const total = cart.reduce((sum,item)=>sum +(item.price*item.quantity),0);
                alert(`Thank your for your purcahse!\nTotal:${total.toFixed(2)}`);
                cart=[];
                updateCart();
                toggleCart();
             }
             //Initiliaze the page
             displayProducts();
        