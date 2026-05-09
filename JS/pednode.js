// ==========================================
// CLASES
// ==========================================

class Producto {
    constructor(id, nombre, precio, imagen, categoria) {
        this.id = id; this.nombre = nombre; this.precio = parseFloat(precio);
        this.imagen = imagen; this.categoria = categoria;
    }
}

class Carrito {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('pn_cart_data')) || [];
    }

    actualizar() {
        localStorage.setItem('pn_cart_data', JSON.stringify(this.items));
        this.render();
    }

    agregar(p) { 
        this.items.push(p); 
        this.actualizar(); 
        mostrarToast(p);
    }

    eliminar(idx) { 
        this.items.splice(idx, 1); 
        this.actualizar(); 
    }

    vaciar() { this.items = []; this.actualizar(); }

    render() {
        const list = document.getElementById('items-carrito');
        const count = document.getElementById('cart-count');
        const total = document.getElementById('total-precio');
        
        list.innerHTML = this.items.length === 0 
            ? '<p style="text-align:center; opacity:0.4; padding:20px;">Tu carrito está vacío 🐾</p>' 
            : '';
        
        let suma = 0;
        this.items.forEach((p, i) => {
            suma += p.precio;
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div><span style="font-size:1.4rem">${p.imagen}</span> <b>${p.nombre}</b></div>
                <div><span style="color:var(--pink)">$${p.precio}</span> 
                <button onclick="appCarrito.eliminar(${i})" style="background:none; border:none; color:#ff4444; cursor:pointer; margin-left:10px">✕</button></div>
            `;
            list.appendChild(div);
        });

        count.innerText = this.items.length;
        total.innerText = `$${suma.toFixed(2)}`;
    }
}

// ==========================================
// DATOS E INICIALIZACIÓN
// ==========================================

let catalogo = JSON.parse(localStorage.getItem('pn_stock')) || [
    // ── ALIMENTOS ──
    new Producto(1,  "Croquetas Pro",        45,  "🍖", "alimento"),
    new Producto(2,  "Croquetas Light",       38,  "🥗", "alimento"),
    new Producto(3,  "Alimento Húmedo Pollo", 22,  "🍗", "alimento"),
    new Producto(4,  "Alimento Húmedo Res",   22,  "🥩", "alimento"),
    new Producto(5,  "Snack Dental",          18,  "🦷", "alimento"),
    new Producto(6,  "Galletas de Avena",     12,  "🍪", "alimento"),
    new Producto(7,  "Premios Entrenamiento", 15,  "⭐", "alimento"),
    new Producto(8,  "Pasta de Atún",         20,  "🐟", "alimento"),
    new Producto(9,  "Leche para Perros",     16,  "🥛", "alimento"),
    new Producto(10, "Suplemento Omega 3",    35,  "💊", "alimento"),
    new Producto(11, "Comida para Gatitos",   28,  "🐱", "alimento"),
    new Producto(12, "Dieta Hipoalergénica",  55,  "🌾", "alimento"),
    new Producto(13, "Croquetas Senior",      48,  "👴", "alimento"),

    // ── JUGUETES ──
    new Producto(14, "Pelota Neón",           15,  "🎾", "juguetes"),
    new Producto(15, "Hueso de Goma",         12,  "🦴", "juguetes"),
    new Producto(16, "Ratón de Peluche",      10,  "🐭", "juguetes"),
    new Producto(17, "Cuerda Trenzada",       14,  "🪢", "juguetes"),
    new Producto(18, "Pelota Sonora",         18,  "🔔", "juguetes"),
    new Producto(19, "Túnel para Gatos",      32,  "🕳️", "juguetes"),
    new Producto(20, "Frisbee Resistente",    20,  "🥏", "juguetes"),
    new Producto(21, "Juguete Dispensador",   28,  "🎲", "juguetes"),
    new Producto(22, "Caña con Plumas",       11,  "🪶", "juguetes"),
    new Producto(23, "Pelota de Estambre",    9,   "🧶", "juguetes"),
    new Producto(24, "Kong Clásico",          25,  "🏉", "juguetes"),
    new Producto(25, "Arenero Plegable",      40,  "📦", "juguetes"),
    new Producto(26, "Rascador de Esquina",   35,  "🪝", "juguetes"),

    // ── ACCESORIOS ──
    new Producto(27, "Collar Rosa",           22,  "💗", "accesorios"),
    new Producto(28, "Collar LED",            30,  "💡", "accesorios"),
    new Producto(29, "Arnés Ajustable",       38,  "🦺", "accesorios"),
    new Producto(30, "Correa Retráctil",      45,  "📏", "accesorios"),
    new Producto(31, "Cama Redonda",          60,  "🛏️", "accesorios"),
    new Producto(32, "Cama Ortopédica",       85,  "🛋️", "accesorios"),
    new Producto(33, "Transportadora S",      55,  "🧳", "accesorios"),
    new Producto(34, "Transportadora L",      75,  "🗃️", "accesorios"),
    new Producto(35, "Bebedero Automático",   48,  "💧", "accesorios"),
    new Producto(36, "Comedero Doble",        25,  "🍽️", "accesorios"),
    new Producto(37, "Placa de Identificación",12, "🏷️", "accesorios"),
    new Producto(38, "Ropa Impermeable",      42,  "🧥", "accesorios"),
    new Producto(39, "Pañales para Perros",   18,  "🩲", "accesorios"),
    new Producto(40, "GPS para Mascotas",     95,  "📍", "accesorios"),

    // ── ASEO ──
    new Producto(41, "Shampoo Hipoalergénico",24,  "🧴", "aseo"),
    new Producto(42, "Shampoo Antipulgas",    26,  "🚿", "aseo"),
    new Producto(43, "Acondicionador Suave",  22,  "💆", "aseo"),
    new Producto(44, "Cepillo de Cerdas",     15,  "🪮", "aseo"),
    new Producto(45, "Cortaúñas Seguro",      18,  "✂️", "aseo"),
    new Producto(46, "Toallitas Húmedas x20", 10,  "🧻", "aseo"),
    new Producto(47, "Perfume para Mascotas", 28,  "🌸", "aseo"),
    new Producto(48, "Limpiador de Oídos",    16,  "👂", "aseo"),
    new Producto(49, "Pasta Dental Canina",   14,  "🦷", "aseo"),
    new Producto(50, "Cepillo de Dientes",    12,  "🪥", "aseo"),
    new Producto(51, "Guante Desmellador",    20,  "🧤", "aseo"),
    new Producto(52, "Spray Antiolor",        22,  "✨", "aseo"),
    new Producto(53, "Kit de Aseo Completo",  65,  "🎁", "aseo"),
];

const appCarrito = new Carrito();

// ==========================================
// RENDER DEL CATÁLOGO (función única)
// ==========================================

function renderCatalogo(lista) {
    const grid = document.getElementById('catalogo');
    grid.innerHTML = '';

    if (lista.length === 0) {
        grid.innerHTML = '<p style="text-align:center; opacity:0.5; padding:30px; grid-column:1/-1;">No se encontraron productos 🔍</p>';
        return;
    }

    lista.forEach(p => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
            <button class="btn-eliminar dev-only" onclick="borrarStock(${p.id})">Borrar</button>
            <span class="card-img">${p.imagen}</span>
            <h3>${p.nombre}</h3>
            <p style="color:var(--peach); margin:10px 0">$${p.precio.toFixed(2)}</p>
            <button class="btn-primary" style="width:100%; border:none; background:var(--pink); color:white; padding:10px; border-radius:10px; cursor:pointer" onclick="appCarrito.agregar(catalogo.find(x => x.id === ${p.id}))">Añadir al carrito</button>
        `;
        grid.appendChild(div);
    });
}

// ==========================================
// BUSCADOR (único, corregido)
// ==========================================

const buscador = document.getElementById('buscador');

if (buscador) {
    buscador.addEventListener('input', (e) => {
        const termino = e.target.value.toLowerCase().trim();

        const filtrados = catalogo.filter(producto =>
            producto.nombre.toLowerCase().includes(termino)
        );

        const tituloSeccion = document.getElementById('categoria-titulo');
        if (tituloSeccion) {
            tituloSeccion.innerText = termino === "" 
                ? "Todos los Productos" 
                : `Resultados para: "${termino}"`;
        }

        // ✅ Llama a renderCatalogo (nombre correcto)
        renderCatalogo(filtrados);
    });
}

// ==========================================
// FILTROS POR CATEGORÍA
// ==========================================

document.querySelectorAll('.nav-item').forEach(btn => {
    btn.onclick = () => {
        document.querySelector('.nav-item.active').classList.remove('active');
        btn.classList.add('active');
        const cat = btn.dataset.cat;
        document.getElementById('categoria-titulo').innerText = btn.innerText;

        // Limpiamos el buscador al cambiar de categoría
        if (buscador) buscador.value = '';

        renderCatalogo(cat === 'todos' ? catalogo : catalogo.filter(p => p.categoria === cat));
    };
});

// ==========================================
// ROLES
// ==========================================

const rSel = document.getElementById('role-selector');
function setRole(r) { document.body.className = `role-${r}`; localStorage.setItem('pn_role', r); rSel.value = r; }
rSel.onchange = (e) => setRole(e.target.value);

// ==========================================
// FORMULARIO ADMIN
// ==========================================

document.getElementById('form-agregar').onsubmit = (e) => {
    e.preventDefault();
    const p = new Producto(
        Date.now(),
        document.getElementById('nuevo-nombre').value,
        document.getElementById('nuevo-precio').value,
        document.getElementById('nuevo-emoji').value,
        document.getElementById('nueva-cat').value
    );
    catalogo.push(p);
    localStorage.setItem('pn_stock', JSON.stringify(catalogo));
    renderCatalogo(catalogo);
    e.target.reset();
};

function borrarStock(id) {
    catalogo = catalogo.filter(p => p.id !== id);
    localStorage.setItem('pn_stock', JSON.stringify(catalogo));
    renderCatalogo(catalogo);
}

// ==========================================
// ✅ TOAST DE CONFIRMACIÓN
// ==========================================
 
let toastTimer = null;
 
function mostrarToast(p) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    document.getElementById('toast-icon').innerText = p.imagen;
    document.getElementById('toast-title').innerText = `¡${p.nombre} añadido!`;
    document.getElementById('toast-sub').innerText = `Montado al carrito — $${p.precio.toFixed(2)}`;

    toast.classList.remove('show');
    void toast.offsetWidth;
    toast.classList.add('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ==========================================
// MODAL CARRITO
// ==========================================

const mod = document.getElementById('modal-carrito');
document.getElementById('btn-carrito').onclick = () => mod.style.display = 'flex';
document.getElementById('cerrar-btn').onclick = () => mod.style.display = 'none';
document.getElementById('vaciar-btn').onclick = () => appCarrito.vaciar();
window.onclick = (e) => { if (e.target == mod) mod.style.display = 'none'; };

// ==========================================
// CARGA INICIAL
// ==========================================

renderCatalogo(catalogo);
appCarrito.render();
setRole(localStorage.getItem('pn_role') || 'user');