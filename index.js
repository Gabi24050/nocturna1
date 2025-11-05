const fechaHoy = new Date();
const opciones = { day: '2-digit', month: '2-digit', year: 'numeric' };
document.getElementById('fecha').textContent = fechaHoy.toLocaleDateString('es-ES', opciones);

let clientes = JSON.parse(localStorage.getItem('clientes')) || [];
let eventos = JSON.parse(localStorage.getItem('eventos')) || [];

function mostrarClientes() {
    const lista = document.querySelector('.registro-cliente .item-container');
    lista.innerHTML = '';
    clientes.forEach((cliente, index) => {
        const div = document.createElement('div');
        div.className = 'registered-item fila-registro';
        div.innerHTML = `
            <span>${cliente.nombre} - ${cliente.tipo} - Estado: ${cliente.estado}</span>
            <div class="item-actions">
                <span onclick="editarCliente(${index})" class="material-icons edit-icon">edit</span>
                <span onclick="eliminarCliente(${index})" class="material-icons delete-icon">delete</span>
                <span onclick="cambiarEstadoCliente(${index})" class="material-icons refresh-icon">refresh</span>
            </div>
        `;
        lista.appendChild(div);
    });
}

function agregarCliente() {
    const nombre = document.getElementById('nombrecliente').value.trim();
    const tipo = document.getElementById('tipoentrada').value.trim();
    if (!nombre || !tipo) return alert('Por favor completa todos los campos');
    clientes.push({ nombre, tipo, estado: 'Activo' });
    localStorage.setItem('clientes', JSON.stringify(clientes));
    mostrarClientes();
    document.getElementById('nombrecliente').value = '';
    document.getElementById('tipoentrada').value = '';
}

function editarCliente(index) {
    const cliente = clientes[index];
    const nuevoNombre = prompt('Editar nombre del cliente:', cliente.nombre);
    const nuevoTipo = prompt('Editar tipo de entrada:', cliente.tipo);
    if (nuevoNombre && nuevoTipo) {
        clientes[index].nombre = nuevoNombre;
        clientes[index].tipo = nuevoTipo;
        localStorage.setItem('clientes', JSON.stringify(clientes));
        mostrarClientes();
    }
}

function eliminarCliente(index) {
    if (confirm('Seguro que quieres eliminar este cliente?')) {
        clientes.splice(index, 1);
        localStorage.setItem('clientes', JSON.stringify(clientes));
        mostrarClientes();
    }
}

function cambiarEstadoCliente(index) {
    clientes[index].estado = clientes[index].estado === 'Activo' ? 'Retirado' : 'Activo';
    localStorage.setItem('clientes', JSON.stringify(clientes));
    mostrarClientes();
}

function mostrarEventos() {
    const lista = document.querySelector('.registro-evento .item-container');
    lista.innerHTML = '';
    eventos.forEach((evento, index) => {
        const div = document.createElement('div');
        div.className = 'registered-item fila-registro';
        div.innerHTML = `
            <span>${evento.nombre} - ${evento.dj} - Estado: ${evento.estado}</span>
            <div class="item-actions">
                <span onclick="editarEvento(${index})" class="material-icons edit-icon">edit</span>
                <span onclick="eliminarEvento(${index})" class="material-icons delete-icon">delete</span>
                <span onclick="cambiarEstadoEvento(${index})" class="material-icons refresh-icon">refresh</span>
            </div>
        `;
        lista.appendChild(div);
    });
}

function agregarEvento() {
    const nombre = document.querySelector('.registro-evento input[placeholder="Nombre del evento"]').value.trim();
    const dj = document.querySelector('.registro-evento input[placeholder="DJ invitado"]').value.trim();
    eventos.push({ nombre, dj, estado: 'Activo' });
    localStorage.setItem('eventos', JSON.stringify(eventos));
    mostrarEventos();
    document.querySelector('.registro-evento input[placeholder="Nombre del evento"]').value = '';
    document.querySelector('.registro-evento input[placeholder="DJ invitado"]').value = '';
}

function editarEvento(index) {
    const evento = eventos[index];
    const nuevoNombre = prompt('Editar nombre del evento:', evento.nombre);
    const nuevoDj = prompt('Editar DJ invitado:', evento.dj);
    if (nuevoNombre && nuevoDj) {
        eventos[index].nombre = nuevoNombre;
        eventos[index].dj = nuevoDj;
        localStorage.setItem('eventos', JSON.stringify(eventos));
        mostrarEventos();
    }
}

function eliminarEvento(index) {
    if (confirm('¿Seguro que quieres eliminar este evento?')) {
        eventos.splice(index, 1);
        localStorage.setItem('eventos', JSON.stringify(eventos));
        mostrarEventos();
    }
}

function cambiarEstadoEvento(index) {
    eventos[index].estado = eventos[index].estado === 'Activo' ? 'Finalizado' : 'Activo';
    localStorage.setItem('eventos', JSON.stringify(eventos));
    mostrarEventos();
}

document.querySelector('.registro-cliente .btn-primary').addEventListener('click', agregarCliente);
document.querySelector('.registro-evento .btn-primary').addEventListener('click', agregarEvento);

mostrarClientes();
mostrarEventos();


