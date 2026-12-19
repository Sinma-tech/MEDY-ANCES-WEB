const formularios = document.querySelectorAll(
    ".formulario-productos, .form-cliente"
);

formularios.forEach(formulario => {

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const mensaje = formulario.querySelector(".estado-formulario");
        mensaje.textContent =
            "Formulario validado correctamente. " +
            "Demostración académica: no se enviaron los datos.";

    });

});