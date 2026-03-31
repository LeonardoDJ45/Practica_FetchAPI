// URL base de tu API
const URL = "http://localhost:3000/contactos";

// ==========================
// 🔹 EJERCICIO 1: MOSTRAR CONTACTOS (GET)
// ==========================
function mostrarContactos() {
    fetch(URL)
        .then((response) => response.json())
        .then((data) => {
            const tbody = document.getElementById("tablaContactos");
            tbody.innerHTML = "";

            data.data.forEach((contacto) => {
                const tr = document.createElement("tr");

                tr.innerHTML = `
                    <td>${contacto.id}</td>
                    <td>${contacto.nombre}</td>
                    <td>${contacto.telefono}</td>
                    <td>
                        <button class="btn btn-sm btn-danger delete-btn">
                            Eliminar
                        </button>
                    </td>
                `;

                // Evento eliminar
                tr.querySelector(".delete-btn").addEventListener("click", () => {
                    eliminarContacto(contacto.id);
                });

                tbody.appendChild(tr);
            });
        });
}

// Llamar al iniciar
mostrarContactos();


// ==========================
// 🔹 EJERCICIO 2: CREAR CONTACTO (POST)
// ==========================
const form = document.getElementById("contactForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;

    fetch(URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ nombre, telefono }),
    })
        .then((response) => response.json())
        .then((data) => {
            alert(data.message);

            form.reset(); // limpiar formulario
            mostrarContactos(); // refrescar tabla
        });
});


// ==========================
// 🔹 EJERCICIO 3: ELIMINAR CONTACTO (DELETE)
// ==========================
function eliminarContacto(id) {
    fetch(`${URL}/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
    })
        .then((response) => response.json())
        .then((data) => {
            alert(data.message);
            mostrarContactos(); // refrescar tabla
        });
}