// --- UTILIDADES GLOBALES ---
async function api(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || 'Ocurrió un error en la solicitud');
  }

  return data;
}

function mostrarMensaje(texto, tipo = 'success') {
  const elemento = document.getElementById('mensaje');
  if (!elemento) return;

  elemento.textContent = texto;
  elemento.className = `mensaje ${tipo}`;

  setTimeout(() => {
    elemento.textContent = '';
    elemento.className = 'mensaje';
  }, 3500);
}

function escapeHtml(valor) {
  return String(valor ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}


// --- LÓGICA GENERAL SEGÚN LA PÁGINA ACTUAL ---
document.addEventListener('DOMContentLoaded', () => {
  // 1. Sección Juegos
  const tablaJuegos = document.getElementById('tablaJuegos');
  if (tablaJuegos) {
    cargarJuegos();
    const formJuego = document.getElementById('formJuego');
    if (formJuego) formJuego.addEventListener('submit', crearJuego);
  }

  // 2. Sección Usuarios
  const tablaUsuarios = document.getElementById('tablaUsuarios');
  if (tablaUsuarios) {
    cargarUsuarios();
    const formUsuario = document.getElementById('formUsuario');
    if (formUsuario) formUsuario.addEventListener('submit', crearUsuario);
  }

  // 3. Sección Reservas / Alquileres
  const tablaReservas = document.getElementById('tablaReservas');
  if (tablaReservas || document.getElementById('id_usuario')) {
    cargarReservas();
    const formReserva = document.getElementById('formReserva') || document.getElementById('reservaForm');
    if (formReserva) formReserva.addEventListener('submit', crearReserva);
  }
});


// ==========================================
// MÓDULO 1: JUEGOS
// ==========================================
const API_JUEGOS = 'http://localhost:3000/api/juegos';

async function cargarJuegos() {
  try {
    const juegos = await api(API_JUEGOS);
    const tablaJuegos = document.getElementById('tablaJuegos');
    if (!tablaJuegos) return;

    tablaJuegos.innerHTML = '';

    juegos.forEach(juego => {
      const fila = document.createElement('tr');
      fila.innerHTML = `
        <td>#${escapeHtml(juego.id_juego)}</td>
        <td><strong>${escapeHtml(juego.titulo)}</strong></td>
        <td>${escapeHtml(juego.desarrolladora || 'N/A')}</td>
        <td><span class="badge">${escapeHtml(juego.genero)}</span></td>
        <td>${escapeHtml(juego.anio_lanzamiento || 'N/A')}</td>
        <td>
          <span class="badge ${juego.disponible ? 'available' : 'unavailable'}">
            ${juego.disponible ? 'Disponible' : 'Ocupado'}
          </span>
        </td>
        <td>
          <div class="table-actions">
            <button onclick="eliminarJuego(${juego.id_juego})" class="danger">Eliminar</button>
          </div>
        </td>
      `;
      tablaJuegos.appendChild(fila);
    });
  } catch (error) {
    mostrarMensaje(error.message, 'error');
  }
}

async function crearJuego(e) {
  e.preventDefault();
  const nuevoJuego = {
    titulo: document.getElementById('titulo').value,
    desarrolladora: document.getElementById('desarrolladora').value,
    genero: document.getElementById('genero').value,
    anio_lanzamiento: document.getElementById('anio_lanzamiento').value
  };

  try {
    await api(API_JUEGOS, {
      method: 'POST',
      body: JSON.stringify(nuevoJuego)
    });
    e.target.reset();
    mostrarMensaje('¡Juego registrado con éxito en SQL!', 'success');
    cargarJuegos();
  } catch (error) {
    mostrarMensaje(error.message, 'error');
  }
}

async function eliminarJuego(id) {
  if (!confirm('¿Estás seguro de eliminar este juego?')) return;
  try {
    await api(`${API_JUEGOS}/${id}`, { method: 'DELETE' });
    mostrarMensaje('Juego eliminado correctamente', 'success');
    cargarJuegos();
  } catch (error) {
    mostrarMensaje(error.message, 'error');
  }
}


// ==========================================
// MÓDULO 2: USUARIOS
// ==========================================
const API_USUARIOS = 'http://localhost:3000/api/usuarios';

async function cargarUsuarios() {
  try {
    const usuarios = await api(API_USUARIOS);
    const tablaUsuarios = document.getElementById('tablaUsuarios');
    if (!tablaUsuarios) return;

    tablaUsuarios.innerHTML = '';

    usuarios.forEach(usuario => {
      const fila = document.createElement('tr');
      fila.innerHTML = `
        <td>#${escapeHtml(usuario.id_usuario)}</td>
        <td><strong>${escapeHtml(usuario.nombre)}</strong></td>
        <td>${escapeHtml(usuario.correo)}</td>
        <td>
          <div class="table-actions">
            <button onclick="eliminarUsuario(${usuario.id_usuario})" class="danger">Eliminar</button>
          </div>
        </td>
      `;
      tablaUsuarios.appendChild(fila);
    });
  } catch (error) {
    mostrarMensaje(error.message, 'error');
  }
}

async function crearUsuario(e) {
  e.preventDefault();
  const nuevoUsuario = {
    nombre: document.getElementById('nombre').value,
    correo: document.getElementById('correo').value
  };

  try {
    await api(API_USUARIOS, {
      method: 'POST',
      body: JSON.stringify(nuevoUsuario)
    });
    e.target.reset();
    mostrarMensaje('¡Usuario registrado con éxito en SQL!', 'success');
    cargarUsuarios();
  } catch (error) {
    mostrarMensaje(error.message, 'error');
  }
}

async function eliminarUsuario(id) {
  if (!confirm('¿Estás seguro de eliminar este usuario?')) return;
  try {
    await api(`${API_USUARIOS}/${id}`, { method: 'DELETE' });
    mostrarMensaje('Usuario eliminado correctamente', 'success');
    cargarUsuarios();
  } catch (error) {
    mostrarMensaje(error.message, 'error');
  }
}


// ==========================================
// MÓDULO 3: RESERVAS / ALQUILERES
// ==========================================
const API_RESERVAS = 'http://localhost:3000/api/reservas';

async function cargarReservas() {
  try {
    const [usuarios, juegos, reservas] = await Promise.all([
      api(API_USUARIOS).catch(() => []),
      api(API_JUEGOS).catch(() => []),
      api(API_RESERVAS).catch(() => [])
    ]);

    // Rellenar select de usuarios
    const selectUsuario = document.getElementById('id_usuario');
    if (selectUsuario && Array.isArray(usuarios)) {
      selectUsuario.innerHTML = '<option value="">Seleccione un usuario</option>' +
        usuarios.map(u => `<option value="${u.id_usuario}">${escapeHtml(u.nombre)}</option>`).join('');
    }

    // Rellenar select de juegos disponibles
    const selectJuego = document.getElementById('id_juego');
    if (selectJuego && Array.isArray(juegos)) {
      selectJuego.innerHTML = '<option value="">Seleccione un juego</option>' +
        juegos.filter(j => j.disponible).map(j =>
          `<option value="${j.id_juego}">${escapeHtml(j.titulo)}</option>`
        ).join('');
    }

    // Rellenar tabla de reservas con nombres reales
    const tablaReservas = document.getElementById('tablaReservas');
    if (tablaReservas && Array.isArray(reservas)) {
      tablaReservas.innerHTML = '';
      reservas.forEach(reserva => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
          <td>#${escapeHtml(reserva.id_reserva || reserva.id_prestamo || reserva.id)}</td>
          <td><strong>${escapeHtml(reserva.nombre_usuario || reserva.usuario || 'N/A')}</strong></td>
          <td>${escapeHtml(reserva.titulo_juego || reserva.juego || 'N/A')}</td>
          <td>${escapeHtml(reserva.fecha_reserva || reserva.fecha_prestamo || 'N/A')}</td>
          <td><span class="badge available">${escapeHtml(reserva.estado || 'ACTIVA')}</span></td>
          <td>
            <div class="table-actions">
              <button onclick="eliminarReserva(${reserva.id_reserva || reserva.id_prestamo || reserva.id})" class="danger">Cancelar</button>
            </div>
          </td>
        `;
        tablaReservas.appendChild(fila);
      });
    }
  } catch (error) {
    mostrarMensaje(error.message, 'error');
  }
}

async function crearReserva(e) {
  e.preventDefault();
  const nuevaReserva = {
    id_usuario: document.getElementById('id_usuario').value,
    id_juego: document.getElementById('id_juego').value
  };

  try {
    await api(API_RESERVAS, {
      method: 'POST',
      body: JSON.stringify(nuevaReserva)
    });
    e.target.reset();
    mostrarMensaje('¡Reserva registrada con éxito en SQL!', 'success');
    cargarReservas();
  } catch (error) {
    mostrarMensaje(error.message, 'error');
  }
}

async function eliminarReserva(id) {
  if (!confirm('¿Estás seguro de cancelar esta reserva?')) return;
  try {
    await api(`${API_RESERVAS}/${id}`, { method: 'DELETE' });
    mostrarMensaje('Reserva eliminada correctamente', 'success');
    cargarReservas();
  } catch (error) {
    mostrarMensaje(error.message, 'error');
  }
}