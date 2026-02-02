function saludar() {
    alert("Hola desde la funcion saludar");
    document.body.style.backgroundColor = "lightblue";
}

document.getElementById("btnClick2").addEventListener("click", function() {
    alert("Botón clickeado!");
});

document.getElementById("btnClick3")
    .addEventListener("click", function(evento) {
        alert("Pisicion del clic - X: " + evento.clientX + ", Y: " + evento.clientY);
    });

/*document.getElementById("miInput")
    .addEventListener("input", function(evento) {
        alert("Valor del input: " + evento.target.value);
    });*/

document.getElementById("miInput")
    .addEventListener("keydown", function(evento) { 
        alert("Valor del input: " + evento.key);
    });

document.getElementById("miInput2")
    .addEventListener("change", function(evento) {
        alert("Valor cambio a: " + evento.target.value);
    });

//Evento que se dispara cuando la pagina se ha cargado completamente
window.addEventListener("load", function(){
 alert("La página ha cargado completamente.");
});


//Cambiar dinamicamente el contenido de la pagin HTML con DOM
document.querySelector(".saludo").innerHTML = "<h2>Hola desde JavaScript y el DOM</h2>";