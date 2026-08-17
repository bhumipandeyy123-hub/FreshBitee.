
/* =========================
   FreshBite - Final Script
   Frontend-only demo using localStorage
========================= */

const FOOD_ITEMS = [
  {id:1,name:"Margherita Pizza",price:299,category:"Pizza",veg:true,image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",desc:"Fresh mozzarella, tomato sauce and herbs."},
  {id:2,name:"Cheese Burger",price:199,category:"Burger",veg:true,image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",desc:"Juicy patty, cheese, lettuce and signature sauce."},
  {id:3,name:"White Sauce Pasta",price:249,category:"Pasta",veg:true,image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",desc:"Creamy pasta with herbs and vegetables."},
  {id:4,name:"Veg Biryani",price:229,category:"Indian",veg:true,image:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",desc:"Fragrant basmati rice with Indian spices."},
  {id:5,name:"Masala Noodles",price:179,category:"Indian",veg:true,image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",desc:"Spicy noodles tossed with fresh vegetables."},
  {id:6,name:"Cold Coffee",price:129,category:"Drinks",veg:true,image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",desc:"Chilled creamy coffee for a refreshing break."},
  {id:7,name:"Paneer Tikka",price:279,category:"Indian",veg:true,image:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",desc:"Grilled paneer with aromatic spices."},
  {id:8,name:"Farmhouse Pizza",price:349,category:"Pizza",veg:true,image:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",desc:"Loaded with fresh vegetables and cheese."}
];

const RESTAURANTS = [
  {id:1,name:"Spice Hub",category:"Indian",rating:4.8,image:"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"},
  {id:2,name:"Pizza Palace",category:"Italian",rating:4.7,image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80"},
  {id:3,name:"Dragon Bowl",category:"Chinese",rating:4.6,image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80"},
  {id:4,name:"Burger Hub",category:"Fast Food",rating:4.5,image:"https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80"}
];

const money = n => `₹${Number(n).toLocaleString("en-IN")}`;

function getCart(){
  try { return JSON.parse(localStorage.getItem("freshbiteCart")) || []; }
  catch(e){ return []; }
}
function saveCart(cart){ localStorage.setItem("freshbiteCart", JSON.stringify(cart)); }
function getUser(){
  try { return JSON.parse(localStorage.getItem("freshbiteUser")) || null; }
  catch(e){ return null; }
}
function showToast(message){
  let t=document.querySelector(".toast");
  if(!t){ t=document.createElement("div"); t.className="toast"; document.body.appendChild(t); }
  t.textContent=message; t.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer=setTimeout(()=>t.classList.remove("show"),2200);
}
function updateCartCount(){
  const count=getCart().reduce((sum,item)=>sum+item.qty,0);
  document.querySelectorAll(".cart-count").forEach(el=>el.textContent=count);
}

function addToCart(id){
  const item=FOOD_ITEMS.find(x=>x.id===Number(id));
  if(!item) return;
  const cart=getCart();
  const existing=cart.find(x=>x.id===item.id);
  if(existing) existing.qty++;
  else cart.push({...item,qty:1});
  saveCart(cart);
  updateCartCount();
  showToast(`${item.name} added to cart`);
}

function updateQuantity(id,delta){
  const cart=getCart();
  const item=cart.find(x=>x.id===Number(id));
  if(!item) return;
  item.qty += delta;
  const next=item.qty<=0 ? cart.filter(x=>x.id!==Number(id)) : cart;
  saveCart(next);
  renderCart();
  updateCartCount();
}

function removeFromCart(id){
  saveCart(getCart().filter(x=>x.id!==Number(id)));
  renderCart();
  updateCartCount();
  showToast("Item removed from cart");
}

function clearCart(){
  saveCart([]);
  renderCart();
  updateCartCount();
}

function cartTotal(){
  return getCart().reduce((sum,item)=>sum+(item.price*item.qty),0);
}

function renderCart(){
  const box=document.getElementById("cart-items");
  if(!box) return;
  const cart=getCart();
  if(!cart.length){
    box.innerHTML=`<div class="empty-state"><h3>Your cart is empty 🛒</h3><p>Add something delicious from the menu.</p><br><a class="primary-btn" href="menu.html">Browse Menu</a></div>`;
  }else{
    box.innerHTML=cart.map(item=>`
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h3>${item.name}</h3>
          <p>${money(item.price)} each</p>
          <div class="qty-controls">
            <button onclick="updateQuantity(${item.id},-1)">−</button>
            <strong>${item.qty}</strong>
            <button onclick="updateQuantity(${item.id},1)">+</button>
          </div>
        </div>
        <div>
          <strong>${money(item.price*item.qty)}</strong><br>
          <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>`).join("");
  }
  const total=document.getElementById("total-price");
  if(total) total.textContent=money(cartTotal());
}

function checkout(){
  if(!getCart().length){ showToast("Your cart is empty"); return; }
  window.location.href="checkout.html";
}

function renderMenu(items=FOOD_ITEMS){
  const box=document.getElementById("food-container");
  if(!box) return;
  if(!items.length){ box.innerHTML=`<div class="empty-state">No food found. Try another search.</div>`; return; }
  box.innerHTML=items.map(item=>`
    <div class="food-card">
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
      <h4>${money(item.price)}</h4>
      <button onclick="addToCart(${item.id})">Add to Cart</button>
    </div>`).join("");
}

function filterCategory(category){
  document.querySelectorAll(".filter-section button").forEach(b=>b.classList.toggle("active",b.textContent.trim()===category));
  renderMenu(category==="All"?FOOD_ITEMS:FOOD_ITEMS.filter(x=>x.category===category));
}
function searchFood(){
  const q=(document.getElementById("search-input")?.value||"").toLowerCase().trim();
  renderMenu(FOOD_ITEMS.filter(x=>(x.name+" "+x.category+" "+x.desc).toLowerCase().includes(q)));
}

function renderRestaurants(list=RESTAURANTS){
  const box=document.getElementById("restaurant-container");
  if(!box) return;
  box.innerHTML=list.map(r=>`
    <div class="restaurant-card">
      <img src="${r.image}" alt="${r.name}">
      <h3>${r.name}</h3>
      <p>⭐ ${r.rating} | ${r.category}</p>
      <button onclick="window.location.href='menu.html'">View Menu</button>
    </div>`).join("");
}
function filterRestaurant(category){
  renderRestaurants(category==="All"?RESTAURANTS:RESTAURANTS.filter(x=>x.category===category));
}

function registerUser(){
  const name=document.getElementById("register-name")?.value.trim();
  const email=document.getElementById("register-email")?.value.trim().toLowerCase();
  const password=document.getElementById("register-password")?.value;
  const confirm=document.getElementById("confirm-password")?.value;
  if(!name||!email||!password||!confirm){alert("Please fill all fields.");return;}
  if(!/^\S+@\S+\.\S+$/.test(email)){alert("Please enter a valid email.");return;}
  if(password.length<6){alert("Password must be at least 6 characters.");return;}
  if(password!==confirm){alert("Passwords do not match.");return;}
  localStorage.setItem("freshbiteUser",JSON.stringify({name,email,password}));
  localStorage.setItem("freshbiteLoggedIn","true");
  alert("Registration successful!");
  window.location.href="account.html";
}

function loginUser(){
  const email=document.getElementById("login-email")?.value.trim().toLowerCase();
  const password=document.getElementById("login-password")?.value;
  const user=getUser();
  if(!email||!password){alert("Please enter email and password.");return;}
  if(!user || user.email!==email || user.password!==password){
    alert("Invalid login details. Please register first.");
    return;
  }
  localStorage.setItem("freshbiteLoggedIn","true");
  alert("Login successful!");
  window.location.href="account.html";
}

function logoutUser(){
  localStorage.removeItem("freshbiteLoggedIn");
  window.location.href="login.html";
}

function loadAccount(){
  const user=getUser();
  const name=document.getElementById("account-name");
  const email=document.getElementById("account-email");
  if(name) name.textContent=user?.name || "Guest User";
  if(email) email.textContent=user?.email || "Not Available";

  const box=document.getElementById("order-history");
  if(!box) return;
  let orders=[];
  try{orders=JSON.parse(localStorage.getItem("freshbiteOrders"))||[];}catch(e){}
  if(!orders.length){
    box.innerHTML=`<div class="empty-state"><p>No orders yet.</p><a class="primary-btn" href="menu.html">Start Ordering</a></div>`;
    return;
  }
  box.innerHTML=orders.map(o=>`
    <div class="order-card">
      <h3>Order #${o.id}</h3>
      <p><strong>Total:</strong> ${money(o.total)}</p>
      <p><strong>Payment:</strong> ${o.payment}</p>
      <p><strong>Status:</strong> ${o.status}</p>
      <p><strong>Date:</strong> ${o.date}</p>
    </div>`).join("");
}

function placeOrder(){
  const name=document.getElementById("customer-name")?.value.trim();
  const phone=document.getElementById("customer-phone")?.value.trim();
  const address=document.getElementById("customer-address")?.value.trim();
  const payment=document.getElementById("payment-method")?.value;
  const cart=getCart();

  if(!cart.length){alert("Your cart is empty.");window.location.href="menu.html";return;}
  if(!name||!phone||!address){alert("Please fill your delivery details.");return;}
  if(!/^\d{10}$/.test(phone.replace(/\D/g,""))){alert("Please enter a valid 10-digit mobile number.");return;}

  const orders=JSON.parse(localStorage.getItem("freshbiteOrders")||"[]");
  orders.unshift({
    id:"FB"+Date.now().toString().slice(-6),
    total:cartTotal(),
    payment,
    status:"Confirmed",
    date:new Date().toLocaleString("en-IN"),
    items:cart
  });
  localStorage.setItem("freshbiteOrders",JSON.stringify(orders));
  localStorage.setItem("freshbiteLastCustomer",JSON.stringify({name,phone,address}));
  saveCart([]);
  updateCartCount();
  alert("Order placed successfully! 🎉");
  window.location.href="account.html";
}

function sendMessage(){
  const name=document.getElementById("contact-name")?.value.trim();
  const email=document.getElementById("contact-email")?.value.trim();
  const subject=document.getElementById("contact-subject")?.value.trim();
  const message=document.getElementById("contact-message")?.value.trim();
  if(!name||!email||!subject||!message){alert("Please fill all fields.");return;}
  if(!/^\S+@\S+\.\S+$/.test(email)){alert("Please enter a valid email.");return;}
  alert("Thank you! Your message has been sent successfully.");
  document.getElementById("contact-name").value="";
  document.getElementById("contact-email").value="";
  document.getElementById("contact-subject").value="";
  document.getElementById("contact-message").value="";
}

function wireHomeButtons(){
  document.querySelectorAll(".food-card button").forEach((btn,i)=>{
    if(!btn.hasAttribute("onclick")) btn.addEventListener("click",()=>addToCart(FOOD_ITEMS[i]?.id));
  });
  const orderBtn=document.querySelector(".order-btn");
  if(orderBtn) orderBtn.addEventListener("click",()=>window.location.href="menu.html");
  const menuBtn=document.querySelector(".menu-btn");
  if(menuBtn) menuBtn.addEventListener("click",()=>window.location.href="menu.html");
  document.querySelectorAll(".restaurant-card button").forEach(btn=>{
    if(!btn.hasAttribute("onclick")) btn.addEventListener("click",()=>window.location.href="menu.html");
  });
}

document.addEventListener("DOMContentLoaded",()=>{
  updateCartCount();
  renderMenu();
  renderRestaurants();
  renderCart();
  loadAccount();
  wireHomeButtons();

  const user=getUser();
  const loginButtons=document.querySelectorAll(".login-btn");
  loginButtons.forEach(btn=>btn.addEventListener("click",()=>window.location.href=user?"account.html":"login.html"));
});

document.addEventListener("DOMContentLoaded",()=>{
  const homeFood=document.getElementById("home-food-container");
  if(homeFood){
    homeFood.innerHTML=FOOD_ITEMS.slice(0,4).map(item=>`
      <div class="food-card"><img src="${item.image}" alt="${item.name}"><h3>${item.name}</h3><p>${item.desc}</p><h4>${money(item.price)}</h4><button onclick="addToCart(${item.id})">Add to Cart</button></div>`).join("");
  }
  const homeRest=document.getElementById("home-restaurant-container");
  if(homeRest){
    homeRest.innerHTML=RESTAURANTS.map(r=>`
      <div class="restaurant-card"><img src="${r.image}" alt="${r.name}"><h3>${r.name}</h3><p>⭐ ${r.rating} | ${r.category}</p><button onclick="window.location.href='menu.html'">View Menu</button></div>`).join("");
  }
});
