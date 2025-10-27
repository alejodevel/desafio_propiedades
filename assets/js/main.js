// Datos de propiedades en venta
const propiedadesVenta = [
  {
    nombre: "Apartamento de lujo en zona exclusiva",
    src: "assets/img/venta1.jpg",
    descripcion: "Apartamento de lujo ubicado en una zona residencial de alto nivel.",
    ubicacion: "123 Luxury Lane, Santiago, Chile",
    habitaciones: 4,
    banos: 4,
    costo: 5000000,
    smoke: false,
    pets: false,
  },
  {
    nombre: "Casa moderna con vista al lago",
    src: "assets/img/venta2.jpg",
    descripcion: "Casa moderna y luminosa con increíbles vistas al lago.",
    ubicacion: "456 Vista Lago, Puerto Varas, Chile",
    habitaciones: 3,
    banos: 3,
    costo: 3200000,
    smoke: true,
    pets: true,
  },
  {
    nombre: "Departamento céntrico",
    src: "assets/img/venta3.jpg",
    descripcion: "Ideal para inversión o primera vivienda, a pasos del centro.",
    ubicacion: "789 Centro Street, Valdivia, Chile",
    habitaciones: 2,
    banos: 2,
    costo: 1800000,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Cabaña rústica en el bosque",
    src: "assets/img/venta4.jpg",
    descripcion: "Acogedora cabaña de madera rodeada de naturaleza.",
    ubicacion: "Parcela 12, Camino a Ensenada, Chile",
    habitaciones: 2,
    banos: 1,
    costo: 900000,
    smoke: true,
    pets: true,
  },
  {
    nombre: "Penthouse con terraza panorámica",
    src: "assets/img/venta5.jpg",
    descripcion: "Penthouse con una terraza de 100 m2 y vista a toda la ciudad.",
    ubicacion: "Avenida Kennedy 8900, Las Condes, Chile",
    habitaciones: 3,
    banos: 3,
    costo: 6400000,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Casa familiar con gran patio",
    src: "assets/img/venta6.jpg",
    descripcion: "Perfecta para familias grandes, con quincho y amplio jardín.",
    ubicacion: "Calle del Sol 234, Temuco, Chile",
    habitaciones: 5,
    banos: 4,
    costo: 4500000,
    smoke: true,
    pets: false,
  }
];

// Datos de propiedades en alquiler
const propiedadesAlquiler = [
  {
    nombre: "Departamento amoblado en el centro",
    src: "assets/img/alquiler1.jpg",
    descripcion: "Departamento con todas las comodidades a pasos del transporte público.",
    ubicacion: "Calle Balmaceda 145, Puerto Montt, Chile",
    habitaciones: 2,
    banos: 1,
    costo: 600000,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Cabaña frente al mar",
    src: "assets/img/alquiler2.jpg",
    descripcion: "Hermosa cabaña frente al mar, ideal para vacaciones o descanso.",
    ubicacion: "Camino Costero 88, Chiloé, Chile",
    habitaciones: 3,
    banos: 2,
    costo: 800000,
    smoke: true,
    pets: true,
  },
  {
    nombre: "Loft moderno en Providencia",
    src: "assets/img/alquiler3.jpg",
    descripcion: "Loft completamente equipado, ideal para profesionales jóvenes.",
    ubicacion: "Av. Holanda 554, Santiago, Chile",
    habitaciones: 1,
    banos: 1,
    costo: 750000,
    smoke: false,
    pets: false,
  },
  {
    nombre: "Casa amplia en sector residencial",
    src: "assets/img/alquiler4.jpg",
    descripcion: "Espaciosa casa en barrio tranquilo con áreas verdes.",
    ubicacion: "Calle Los Robles 100, La Serena, Chile",
    habitaciones: 4,
    banos: 3,
    costo: 950000,
    smoke: true,
    pets: false,
  },
  {
    nombre: "Departamento con vista al volcán",
    src: "assets/img/alquiler5.jpg",
    descripcion: "Excelente departamento con balcón y vista panorámica.",
    ubicacion: "Camino a Volcán 121, Pucón, Chile",
    habitaciones: 2,
    banos: 1,
    costo: 850000,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Miniestudio en zona universitaria",
    src: "assets/img/alquiler6.jpg",
    descripcion: "Ideal para estudiantes, cerca de universidades y servicios.",
    ubicacion: "Av. República 200, Santiago, Chile",
    habitaciones: 1,
    banos: 1,
    costo: 400000,
    smoke: false,
    pets: false,
  }
];

// Función para renderizar propiedades
function renderizarPropiedades(propiedades, contenedorId, limite = 0) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;

  contenedor.innerHTML = "";
  const lista = limite ? propiedades.slice(0, limite) : propiedades;

  lista.forEach((prop) => {
    contenedor.innerHTML += `
      <div class="card">
        <img src="${prop.src}" alt="${prop.nombre}">
        <h3>${prop.nombre}</h3>
        <p>${prop.descripcion}</p>
        <p><strong>Ubicación:</strong> ${prop.ubicacion}</p>
        <p><strong>Habitaciones:</strong> ${prop.habitaciones} | <strong>Baños:</strong> ${prop.banos}</p>
        <p><strong>Precio:</strong> $${prop.costo.toLocaleString()}</p>
        <p class="${prop.smoke ? 'permitido' : 'prohibido'}">
          ${prop.smoke ? '🚬 Permitido fumar' : '🚭 No se permite fumar'}
        </p>
        <p class="${prop.pets ? 'permitido' : 'prohibido'}">
          ${prop.pets ? '🐶 Mascotas permitidas' : '🚫 No se permiten mascotas'}
        </p>
      </div>
    `;
  });
}

// Detecta qué página está cargada y muestra el contenido correcto
if (document.getElementById("venta-container")) {
  if (window.location.pathname.includes("propiedades_venta.html")) {
    renderizarPropiedades(propiedadesVenta, "venta-container");
  } else {
    renderizarPropiedades(propiedadesVenta, "venta-container", 3);
  }
}

if (document.getElementById("alquiler-container")) {
  if (window.location.pathname.includes("propiedades_alquiler.html")) {
    renderizarPropiedades(propiedadesAlquiler, "alquiler-container");
  } else {
    renderizarPropiedades(propiedadesAlquiler, "alquiler-container", 3);
  }
}
