document.addEventListener("DOMContentLoaded", () => {
  const pageTitle = document.getElementById("pageTitle");
  const modeSwitch = document.getElementById("darkModeSwitch");
  const modeLabel = document.getElementById("modeLabel");
  const logoutBtn = document.getElementById("logoutBtn");

  // Cambiar título según la página
  if (pageTitle) {
    if (window.location.pathname.includes("index.html")) pageTitle.textContent = "Bienvenido - Login";
    if (window.location.pathname.includes("register.html")) pageTitle.textContent = "Bienvenido - Registro";
    if (window.location.pathname.includes("home.html")) {
      pageTitle.textContent = "Bienvenido - Home";
      logoutBtn.classList.remove("d-none"); // Mostrar logout solo en home
    }
  }

  // ==================
  // Toggle claro/oscuro
  // ==================
  if (modeSwitch) {
    // Cargar preferencia guardada
    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark-mode");
      modeSwitch.checked = true;
      modeLabel.textContent = "☀️ Modo claro";
    }

    modeSwitch.addEventListener("change", () => {
      if (modeSwitch.checked) {
        document.body.classList.add("dark-mode");
        modeLabel.textContent = "☀️ Modo claro";
        localStorage.setItem("theme", "dark");
      } else {
        document.body.classList.remove("dark-mode");
        modeLabel.textContent = "🌙 Modo oscuro";
        localStorage.setItem("theme", "light");
      }
    });
  }

  // ==================
  // Cerrar sesión
  // ==================
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      alert("Sesión cerrada");
      window.location.href = "../index.html";
    });
  }

  // ==================
  // Registro
  // ==================
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("regName").value;
      const email = document.getElementById("regEmail").value;
      const pass = document.getElementById("regPassword").value;

      localStorage.setItem("user", JSON.stringify({ name, email, pass }));
      alert("Registro exitoso");
      window.location.href = "../index.html";
    });
  }

  // ==================
  // Login
  // ==================
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", e => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value;
      const pass = document.getElementById("loginPassword").value;
      const user = JSON.parse(localStorage.getItem("user"));

      if (user && user.email === email && user.pass === pass) {
        alert("Bienvenido " + user.name);
        window.location.href = "./pages/home.html";
      } else {
        alert("Credenciales incorrectas");
      }
    });
  }

  // ==================
  // Cargar productos
  // ==================
  const productForm = document.getElementById("productForm");
  const productList = document.getElementById("productList");

  function renderProducts() {
    const products = JSON.parse(localStorage.getItem("products")) || [];
    if (productList) {
      productList.innerHTML = "";
      products.forEach((p, i) => {
        const card = `
          <div class="col-md-4">
            <div class="card">
              <img src="${p.img}" class="card-img-top" alt="producto">
              <div class="card-body">
                <h5>${p.name}</h5>
                <p>${p.desc}</p>
                <p><strong>$${p.price}</strong></p>
                <p>Stock: ${p.stock}</p>
              </div>
            </div>
          </div>`;
        productList.innerHTML += card;
      });
    }
  }

  if (productForm) {
    productForm.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("prodName").value;
      const price = document.getElementById("prodPrice").value;
      const desc = document.getElementById("prodDesc").value;
      const img = document.getElementById("prodImg").value;
      const stock = document.getElementById("prodStock").value;

      const products = JSON.parse(localStorage.getItem("products")) || [];
      products.push({ name, price, desc, img, stock });
      localStorage.setItem("products", JSON.stringify(products));

      renderProducts();
      e.target.reset();
      alert("Producto agregado!");
    });

    renderProducts();
  }
});
