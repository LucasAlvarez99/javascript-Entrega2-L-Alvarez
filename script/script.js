document.addEventListener('DOMContentLoaded', function () {
  // Modo oscuro toggle
  const toggle = document.getElementById("modeToggle");
const label = document.getElementById("modeLabel");
const body = document.body;

// Cargar estado guardado
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  toggle.checked = true;
  label.textContent = "🌙 Modo oscuro";
} else {
  label.textContent = "☀️ Modo claro";
}

// Evento de cambio
toggle.addEventListener("change", () => {
  if (toggle.checked) {
    body.classList.add("dark-mode");
    localStorage.setItem("theme", "dark");
    label.textContent = "🌙 Modo oscuro";
  } else {
    body.classList.remove("dark-mode");
    localStorage.setItem("theme", "light");
    label.textContent = "☀️ Modo claro";
  }
});
  // Año en el footer
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Logout 
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      localStorage.removeItem('loggedUser');
      window.location.href = '../index.html';
    });
  }

  // Login
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      const pass = document.getElementById('loginPassword').value;
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(u => u.email === email && u.password === pass);
      if (user) {
        localStorage.setItem('loggedUser', JSON.stringify(user));
        window.location.href = './pages/home.html';
      } else {
        alert('Usuario o contraseña incorrectos');
      }
    });

    // Mostrar usuarios registrados (debug)
    const userList = document.getElementById('userList');
    if (userList) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      userList.innerHTML = users.map(u => `<li>${u.email} / ${u.password}</li>`).join('');
    }
  }

  // Registro
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('regName').value;
      const email = document.getElementById('regEmail').value;
      const pass = document.getElementById('regPassword').value;
      const pass2 = document.getElementById('regPassword2').value;
      if (pass !== pass2) {
        alert('Las contraseñas no coinciden');
        return;
      }
      let users = JSON.parse(localStorage.getItem('users') || '[]');
      if (users.some(u => u.email === email)) {
        alert('El email ya está registrado');
        return;
      }
      users.push({ name, email, password: pass });
      localStorage.setItem('users', JSON.stringify(users));
      alert('Registro exitoso. Ahora puedes iniciar sesión.');
      window.location.href = '../index.html';
    });
  }

  // Productos (home)
  const productForm = document.getElementById('productForm');
  const productList = document.getElementById('productList');
  if (productForm && productList) {
    // Previsualización de imagen
    const prodImage = document.getElementById('prodImage');
    const imagePreview = document.getElementById('imagePreview');
    if (prodImage && imagePreview) {
      prodImage.addEventListener('change', function (e) {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = function (ev) {
            imagePreview.src = ev.target.result;
            imagePreview.classList.remove('d-none');
          };
          reader.readAsDataURL(file);
        } else {
          imagePreview.classList.add('d-none');
        }
      });
    }

    // Stock: cambia placeholder según selección
    const stockType = document.getElementById('stockType');
    const stockValue = document.getElementById('stockValue');
    if (stockType && stockValue) {
      stockType.addEventListener('change', function () {
        if (stockType.value === 'cantidad') {
          stockValue.placeholder = 'Cantidad';
        } else {
          stockValue.placeholder = 'Días hábiles de fabricación';
        }
      });
      stockType.dispatchEvent(new Event('change'));
    }

    // Guardar producto
    productForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('prodName').value;
      const price = document.getElementById('prodPrice').value;
      const desc = document.getElementById('prodDesc').value;
      const stockTypeVal = stockType.value;
      const stockVal = stockValue.value;
      let imgData = '';
      if (prodImage && prodImage.files[0]) {
        const reader = new FileReader();
        reader.onload = function (ev) {
          imgData = ev.target.result;
          saveProduct();
        };
        reader.readAsDataURL(prodImage.files[0]);
      } else {
        saveProduct();
      }

      function saveProduct() {
        let products = JSON.parse(localStorage.getItem('products') || '[]');
        products.push({
          name,
          price,
          desc,
          stockType: stockTypeVal,
          stockValue: stockVal,
          img: imgData
        });
        localStorage.setItem('products', JSON.stringify(products));
        productForm.reset();
        if (imagePreview) imagePreview.classList.add('d-none');
        showProducts();
        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('productModal'));
        if (modal) modal.hide();
      }
    });

    // Eliminar producto
    productList.addEventListener('click', function (e) {
      if (e.target.classList.contains('btn-delete-product')) {
        const idx = e.target.getAttribute('data-idx');
        let products = JSON.parse(localStorage.getItem('products') || '[]');
        products.splice(idx, 1);
        localStorage.setItem('products', JSON.stringify(products));
        showProducts();
      }
    });

    // Mostrar productos
    function showProducts() {
      let products = JSON.parse(localStorage.getItem('products') || '[]');
      productList.innerHTML = products.map((prod, idx) => `
        <div class="col-md-4">
          <div class="card h-100">
            ${prod.img ? `<img src="${prod.img}" class="card-img-top" alt="foto">` : ''}
            <div class="card-body">
              <h5 class="card-title">${prod.name}</h5>
              <p class="card-text">${prod.desc}</p>
              <p class="card-text"><strong>Precio:</strong> $${prod.price}</p>
              <p class="card-text">
                <strong>Stock:</strong> 
                ${prod.stockType === 'cantidad' ? prod.stockValue + ' unidades' : prod.stockValue + ' días hábiles'}
              </p>
              <button class="btn btn-danger btn-sm btn-delete-product mt-2" data-idx="${idx}">Eliminar</button>
            </div>
          </div>
        </div>
      `).join('');
    }
    showProducts();
  }
});
