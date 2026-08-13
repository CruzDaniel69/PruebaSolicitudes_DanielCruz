const API_URL = "https://retoolapi.dev/VPWNPM/SolicitudesMantenimiento";

export async function obtenerPorId(id) {
    try {
        const respuesta = await fetch(`${API_URL}/${id}`);

        if (!respuesta.ok) {
            throw new Error("Error al obtener el id");
        }

        const obtenerId = await respuesta.json();
        return obtenerId;
    } catch (error) {
        console.error(error);
    }
}

export async function obtener() {
    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error("Error al obtener los registros");
        }

        const obtenerDatos = await respuesta.json();
        return obtenerDatos;
    } catch (error) {
        console.error("Error al obtener los datos: " + error);
    }
}

export async function crear(solicitud) {
    try {
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(solicitud)
        });

        if (!respuesta.ok) {
            throw new Error("Error al crear")
        }

        const crearDato = await respuesta.json();
        return crearDato;
    } catch (error) {
        console.error(error);
    }
}

export async function actualizar(id, solicitud) {
    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(solicitud)
        });

        if (!respuesta.ok) {
            throw new Error("Error al actualizar el registro");
        }

        const actualizarDato = await respuesta.json();
        return actualizarDato;
    } catch (error) {
        console.error(error);
    }
}

export async function eliminar(id) {
    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!respuesta.ok) {
            throw new Error("Error al eliminar");
        }
        return true;
    } catch (error) {
        console.error(error);
    }
}