import {obtener, obtenerPorId, crear, actualizar, eliminar} from "../service/indexService.js";

const frmAddSolicitudes = document.getElementById("frmAddSolicitudes");
const tbSolis = document.getElementById("tbSolis");
const idSolicitud = document.getElementById("idSolicitud");
const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");
const txtArea = document.getElementById("txtArea");
const txtDesc = document.getElementById("txtDesc");
const numFecha = document.getElementById("numFecha");
const txtPrioridad = document.getElementById("txtPrioridad");

async function mostrarDatos() {
    try {
        const Solicitudes = await obtener();
        tbSolis.innerHTML = "";
        Solicitudes.forEach((solicitud) => {
            tbSolis.innerHTML += `
            <tr>
            <td>${solicitud.id}</td>
            <td>${solicitud.area}</td>
            <td>${solicitud.descripcion}</td>
            <td>${solicitud.fechaSolicitud}</td>
            <td>${solicitud.prioridad}</td>
            <td>
            <button class="btn btn-danger btn-sm" onclick="borrar(${solicitud.id})">Eliminar</button>
            <button class="btn btn-warning btn-sm" onclick="colocarDatosFormulario(${solicitud.id})">Editar</button>
            </td>
            </tr>
            `;
        });
    } catch (error) {
        alert("Error al mostrar los datos: "+error);
    }
}

document.addEventListener("DOMContentLoaded", mostrarDatos);

frmAddSolicitudes.addEventListener("submit", async function (e){
    e.preventDefault();

    const id = idSolicitud.value.trim();
    const Area = txtArea.value.trim();
    const Desc = txtDesc.value.trim();
    const Fecha = numFecha.value.trim();
    const Prioridad = txtPrioridad.value.trim();

    if(Area == ""|| Desc == ""|| Fecha == "" || Prioridad == ""){
        alert("Debes llenar todos los campos");
    }

    const Solicitudes = {
        Area : Area,
        Desc : Desc,
        Fecha: Fecha,
        Prioridad: Prioridad
    };
    
    try {
        if(id != "" ){
            await actualizar(id, Solicitudes);
            alert("Actualizado")
        }
        else{
            await crear(Solicitudes);
            alert("Creado");
        }
    } catch (error) {
        alert("Ocurrio un error: "+error);
    }

    limpiarFormulario();
    await mostrarDatos();
})

function limpiarFormulario(){
    frmAddSolicitudes.reset();

    idSolicitud.value = "";
    btnGuardar.textContent = "Guardar";
    btnCancelar.classList.add("d-none");
}

btnCancelar.addEventListener("click", limpiarFormulario);

async function eliminarSolicitud(id){
    
    const confirmar = confirm("Desea eliminar?");

    if(!confirmar){
        return;
    }
    try {
        await eliminar(id);
        alert("Eliminado");
        limpiarFormulario();
        await mostrarDatos();
    } catch (error) {
        alert("Ocurrio un error: "+error);
    }
}

async function colocarDatosFormulario(id){
    try {
        const datos = await obtenerPorId(id);

        idSolicitud.value = datos.id;
        txtArea.value = datos.area;
        txtDesc.value = datos.desc;
        numFecha.value = datos.fecha;
        txtPrioridad.value = datos.prioridad;

        btnGuardar.textContent = "Actualizar";
        btnCancelar.classList.remove("d-none");
    } catch (error) {
        alert("ERROR: "+error);
    }
}

window.eliminarSolicitud = eliminarSolicitud;
window.colocarDatosFormulario = colocarDatosFormulario; 