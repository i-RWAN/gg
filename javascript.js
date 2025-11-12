/**
 * Global Cart Array for Simulation
 * In a real application, this would use localStorage or a server-side session.
 */
let cart = [];

// --- Cart Functionality ---

/**
 * Adds a product to the simulated cart.
 * @param {string} name - The name of the product.
 * @param {number} price - The price of the product.
 */
function addToCart(name, price) {
    const item = { name, price };
    cart.push(item);
    
    // Alert and provide feedback
    alert(`${name} added to cart! Total items: ${cart.length}`);
    
    // If on the cart page, re-render immediately
    if (document.getElementById('cart-items-container')) {
        renderCart();
    }
}

/**
 * Renders the cart contents onto the cart.html page.
 */
function renderCart() {
    const container = document.getElementById('cart-items-container');
    const totalDisplay = document.getElementById('cart-total');
    
    if (!container || !totalDisplay) return; // Exit if not on cart page

    container.innerHTML = ''; // Clear existing items
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #aaa; padding: 30px;">Your cart is currently empty. Start shopping now!</p>';
    } else {
        cart.forEach((item, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>Price: $${item.price.toFixed(2)}</p>
                </div>
                <button class="cta-button neon-red" style="padding: 5px 10px;" onclick="removeFromCart(${index})">Remove</button>
            `;
            container.appendChild(itemDiv);
            total += item.price;
        });
    }

    totalDisplay.textContent = `$${total.toFixed(2)}`;
}

/**
 * Removes an item from the cart by its index.
 * @param {number} index - The index of the item to remove.
 */
function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart(); // Re-render the cart after removal
}

/**
 * Simulates the checkout process.
 */
function checkoutSimulation() {
    if (cart.length === 0) {
        alert('Your cart is empty. Please add items before checking out.');
        return;
    }
    alert(`Checkout initiated! Total amount: ${document.getElementById('cart-total').textContent}. (This is a simulation.)`);
    clearCart();
}

/**
 * Clears the entire cart.
 */
function clearCart() {
    cart = [];
    alert('Cart cleared!');
    renderCart();
}

// --- Critical Change: Registration Validation (register.html) ---

/**
 * Updates the live password strength feedback based on validation rules.
 */
function updatePasswordFeedback() {
    const password = document.getElementById('reg-password').value;
    const minLength = document.getElementById('min-length');
    const uppercase = document.getElementById('uppercase');
    const lowercase = document.getElementById('lowercase');
    const number = document.getElementById('number');
    const special = document.getElementById('special');

    // Regex for validation:
    const regex = {
        min: /.{8,}/,
        upper: /[A-Z]/,
        lower: /[a-z]/,
        num: /[0-9]/,
        spec: /[!@#$%^&*(),.?":{}|<>]/
    };

    // Helper function to update the class (valid/invalid)
    const update = (element, condition) => {
        element.classList.toggle('valid', condition);
    };

    update(minLength, regex.min.test(password));
    update(uppercase, regex.upper.test(password));
    update(lowercase, regex.lower.test(password));
    update(number, regex.num.test(password));
    update(special, regex.spec.test(password));
}

/**
 * Validates the full registration form (password + email simulation).
 * This addresses the Critical Change: Enhance user registration security.
 * @param {Event} event - The form submission event.
 * @returns {boolean} - True if validation passes, false otherwise.
 */
function validateRegistration(event) {
    event.preventDefault(); // Stop default form submission

    const password = document.getElementById('reg-password').value;
    const email = document.getElementById('reg-email').value;
    const username = document.getElementById('reg-username').value;
    const messageDisplay = document.getElementById('reg-message');
    
    const isPasswordValid = 
        password.length >= 8 &&
        /[A-Z]/.test(password) &&
        /[a-z]/.test(password) &&
        /[0-9]/.test(password) &&
        /[!@#$%^&*(),.?":{}|<>_]/.test(password);

    if (!isPasswordValid) {
        messageDisplay.className = 'message-status';
        messageDisplay.style.color = 'var(--color-neon-red)';
        messageDisplay.textContent = 'Registration failed: Password does not meet all security requirements.';
        return false;
    }

    // --- Simulated Email Verification (to prevent spam/fakes) ---
    // Simple check: If username is "spam" or email ends in ".temp", block registration
    if (username.toLowerCase() === 'spam' || email.toLowerCase().endsWith('.temp')) {
        messageDisplay.className = 'message-status';
        messageDisplay.style.color = 'var(--color-neon-red)';
        messageDisplay.textContent = 'Registration blocked: Detected as potential spam/fake account.';
        return false;
    }

    // Success (Simulated Email Send and Account Creation)
    messageDisplay.className = 'message-status success';
    messageDisplay.textContent = 'Registration successful! A verification link has been sent to your email (simulation).';
    
    // In a real application, you'd send data to a server here.
    console.log('Registration Data (Simulated):', { username, email, password: '***' });
    
    // Optionally clear form
    document.getElementById('registrationForm').reset();
    document.getElementById('password-feedback').innerHTML = '';

    return true;
}