// ---------------------------
// Elements
// ---------------------------
const loginFormContainer = document.getElementById('loginFormContainer');
const signupFormContainer = document.getElementById('signupFormContainer');
const showSignupLink = document.getElementById('showSignupLink');
const showLoginLink = document.getElementById('showLoginLink');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// ---------------------------
// Initial State
// ---------------------------
if (signupFormContainer) signupFormContainer.style.display = "none"; // Hide signup by default

// ---------------------------
// Toggle Forms
// ---------------------------
if (showSignupLink && loginFormContainer && signupFormContainer) {
  showSignupLink.addEventListener('click', () => {
    loginFormContainer.style.display = 'none';
    signupFormContainer.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

if (showLoginLink && signupFormContainer && loginFormContainer) {
  showLoginLink.addEventListener('click', () => {
    signupFormContainer.style.display = 'none';
    loginFormContainer.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---------------------------
// Side Menu Toggle (works on all pages safely)
// ---------------------------
const sideMenu = document.getElementById('sideMenu');
const menuBtn = document.getElementById('menuBtn');
const closeMenu = document.getElementById('closeMenu');

if (sideMenu && menuBtn && closeMenu) {
  sideMenu.style.width = "0"; // Ensure closed initially

  menuBtn.addEventListener('click', () => {
    sideMenu.style.width = '250px';
  });

  closeMenu.addEventListener('click', () => {
    sideMenu.style.width = '0';
  });
}

// ---------------------------
// Login Form Submit
// ---------------------------
if(loginForm){
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginForm.email.value.trim();
    const password = loginForm.password.value.trim();

    if(email && password){
      window.location.href = 'dashboard.html';
    } else {
      alert('Please enter valid credentials.');
    }
  });
}

// ---------------------------
// Signup Form Submit
// ---------------------------
if(signupForm){
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = signupForm.username.value.trim();
    const email = signupForm.email.value.trim();
    const password = signupForm.password.value.trim();
    const confirmPassword = signupForm.confirmPassword.value.trim();
    const terms = signupForm.terms.checked;

    if(!username || !email || !password || !confirmPassword){
      alert('Please fill in all required fields.');
      return;
    }

    if(password !== confirmPassword){
      alert('Passwords do not match.');
      return;
    }

    if(!terms){
      alert('You must agree to the Terms of Service.');
      return;
    }

    // Redirect to dashboard after signup
    window.location.href = 'dashboard.html';
  });
}
// ---------------------------
// Save New Orders to localStorage
// ---------------------------
if(newOrderForm){
  newOrderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const service = serviceSelect.value;
    const link = document.getElementById('link').value.trim();
    const quantity = quantityInput.value;
    const charge = chargeInput.value;

    if(!service || !link || !quantity){
      alert("Please fill in all fields.");
      return;
    }

    // Get existing orders
    let orders = JSON.parse(localStorage.getItem('orders')) || [];

    // Add new order
    orders.push({
      id: Date.now(),
      service,
      link,
      quantity,
      charge
    });

    // Save back to localStorage
    localStorage.setItem('orders', JSON.stringify(orders));

    alert(`Order placed: ${quantity} units of ${service}.\nTotal Charge: NGN ${charge}`);
    newOrderForm.reset();
    chargeInput.value = "0.00";
  });
}

// ---------------------------
// Display Orders in orders.html
// ---------------------------
function loadOrders(){
  const ordersTable = document.getElementById('ordersTable');
  if(!ordersTable) return;

  const orders = JSON.parse(localStorage.getItem('orders')) || [];
  ordersTable.innerHTML = ''; // clear table

  if(orders.length === 0){
    ordersTable.innerHTML = '<tr><td colspan="5">No orders yet.</td></tr>';
    return;
  }

  orders.forEach((order, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${index+1}</td>
      <td>${order.service}</td>
      <td>${order.link}</td>
      <td>${order.quantity}</td>
      <td>NGN ${order.charge}</td>
    `;
    ordersTable.appendChild(row);
  });
}

// Call loadOrders on orders.html page
document.addEventListener('DOMContentLoaded', loadOrders);
