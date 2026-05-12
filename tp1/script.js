


var input_nombre = document.getElementById("nombre");       
var input_apellido = document.getElementById("apellido");  
var input_email = document.getElementById("email");         
var input_telefono = document.getElementById("telefono");   
var input_documento = document.getElementById("documento"); 
var input_submit = document.getElementById("boton_enviar");
var menuButton = document.getElementById("hamburguesa");
var navMenu = document.querySelector(".botones-nav");

if (menuButton && navMenu) {
    menuButton.addEventListener("click", function() {
        navMenu.classList.toggle("activo");
    });
    navMenu.querySelectorAll("a").forEach(function(link) {
        link.addEventListener("click", function() {
            navMenu.classList.remove("activo");
        });
    });
}

input_submit.addEventListener("click", enviarFormulario);

function enviarFormulario(event) {
    event.preventDefault();

    var nombre = input_nombre.value;
    var apellido = input_apellido.value;
    var email = input_email.value;
    var telefono = input_telefono.value;
    var documento = input_documento.value;

    console.log("Nombre: " + nombre);
    console.log("Apellido: " + apellido);
    console.log("Email: " + email);
    console.log("Telefono: " + telefono);
    console.log("Documento: " + documento);

    var placeholder_nombre = document.getElementById("nombre-placeholder");
    placeholder_nombre.innerHTML = " " + nombre ; 
    var placeholder_apellido = document.getElementById("apellido-placeholder");
    placeholder_apellido.innerHTML = " " + apellido; 
    var placeholder_email = document.getElementById("email-placeholder");
    placeholder_email.innerHTML = " " + email; 
    var placeholder_telefono = document.getElementById("telefono-placeholder");
    placeholder_telefono.innerHTML = " " + telefono ; 

    var elemento_feedback = document.getElementById("feedback");
    elemento_feedback.classList.remove("oculto");       

    var elemento_formulario = document.getElementById("formulario");
    elemento_formulario.classList.add("oculto"); 

     var elemento_formulario = document.getElementById("form");
    elemento_formulario.classList.add("oculto"); 
}


var scrollToTopBtn = document.getElementById("scrollToTop");

window.addEventListener("scroll", function() {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add("show");
    } else {
        scrollToTopBtn.classList.remove("show");
    }
});

scrollToTopBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});