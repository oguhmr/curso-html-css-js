/*****************************************************************/
/*****************************************************************/
console.log('Operadores de Comparacion:');

let num = 5;
let valorTexto = '5';

console.log(num == valorTexto);  // true: compara solo el valor
console.log(num === valorTexto); // false: compara valor y tipo


let a = 10;
let b = 20;

console.log(a < b);  // true
console.log(a > b);  // false
console.log(a <= 10); // true
console.log(b >= 15); // true
console.log(typeof a); // 'number'
console.log(typeof valorTexto); // 'string'

/*****************************************************************/
/*****************************************************************/
console.log('Operador Ternario:');

let edad = 18;
let mensaje = (edad >= 18) ? 'Eres mayor de edad' : 'Eres menor de edad';
console.log(mensaje); // 'Eres mayor de edad'

let esMiembro = false;
let descuento = esMiembro ? 0.1 : 0;
console.log(`Descuento aplicado: ${descuento * 100}%`); // 'Descuento aplicado: 0%'

/*****************************************************************/
/*****************************************************************/
console.log('Operadores Aritmeticos:');
let x = 15;
let y = 4;

console.log(x + y); // 19
console.log(x - y); // 11
console.log(x * y); // 60
console.log(x / y); // 3.75
console.log(x % y); // 3

x++;
console.log(x); // 16

y--;
console.log(y); // 3

/*****************************************************************/
/*****************************************************************/
console.log('Operadores Logicos:');

let condicion1 = true;
let condicion2 = false;

console.log(condicion1 && condicion2);  // false
console.log(condicion1 || condicion2);  // true
console.log(!condicion1);               // false
console.log(!condicion2);               // true

/*****************************************************************/
/*****************************************************************/
console.log('Operaciones con String:');
let saludo = 'Hola';
let nombre = 'Mundo';

let mensajeCompleto = saludo + ' ' + nombre + '!';
console.log(mensajeCompleto); // 'Hola Mundo!'

let repetirSaludo = saludo.repeat(3);
console.log(repetirSaludo); // 'HolaHolaHola'

let longitudSaludo = saludo.length;
console.log(`Longitud del saludo: ${longitudSaludo}`); // 'Longitud del saludo: 4'

let saludoMayusculas = saludo.toUpperCase();
console.log(saludoMayusculas); // 'HOLA'

let saludoMinusculas = saludo.toLowerCase();
console.log(saludoMinusculas); // 'hola'

let saludoCortado = mensajeCompleto.slice(0, 4);
console.log(saludoCortado); // 'Hola'

let saludoReemplazado = mensajeCompleto.replace('Mundo', 'JavaScript');
console.log(saludoReemplazado); // 'Hola JavaScript!'

let indiceMundo = mensajeCompleto.indexOf('Mundo');
console.log(`Indice de 'Mundo': ${indiceMundo}`); // 'Indice de 'Mundo': 5'

let saludoArray = mensajeCompleto.split(' ');
console.log(saludoArray); // ['Hola', 'Mundo!']

let palabra = 'Javascript';
console.log(palabra[0]);

/*****************************************************************/
/*****************************************************************/
console.log('Template Strings:');
let lenguaje = 'JavaScript';
let version = 'ES6';

let mensajeTemplate = `Estamos aprendiendo ${lenguaje} en su versión ${version}.`;
console.log(mensajeTemplate); // 'Estamos aprendiendo JavaScript en su versión ES6.'

let multilinea = `Esta es una cadena
que abarca múltiples
líneas.`;
console.log(multilinea);
/*
Esta es una cadena
que abarca múltiples
líneas.
*/

let expresion = `El resultado de 5 + 3 es ${5 + 3}.`;
console.log(expresion); // 'El resultado de 5 + 3 es 8.'

/*****************************************************************/
/*****************************************************************/
console.log('Arreglos:');
let frutas = ['Manzana', 'Banana', 'Cereza'];
console.log(frutas); // ['Manzana', 'Banana', 'Cereza']

frutas.push('Naranja');
console.log(frutas); // ['Manzana', 'Banana', 'Cereza', 'Naranja']

let ultimaFruta = frutas.pop();
console.log(ultimaFruta); // 'Naranja'
console.log(frutas); // ['Manzana', 'Banana', 'Cereza']

let primeraFruta = frutas.shift();
console.log(primeraFruta); // 'Manzana'
console.log(frutas); // ['Banana', 'Cereza']

frutas.unshift('Fresa');
console.log(frutas); // ['Fresa', 'Banana', 'Cereza']

let indiceCereza = frutas.indexOf('Cereza');
console.log(`Indice de Cereza: ${indiceCereza}`); // 'Indice de Cereza: 2'

let frutasString = frutas.join(', ');
console.log(frutasString); // 'Fresa, Banana, Cereza'

let subFrutas = frutas.slice(0, 2);
console.log(subFrutas); // ['Fresa', 'Banana']

frutas.splice(1, 1);
console.log(frutas); // ['Fresa', 'Cereza']


/*****************************************************************/
/*****************************************************************/
console.log('Fecha y Hora actuales:');
let fechaActual = new Date();
console.log(fechaActual); // Muestra la fecha y hora actuales

let anio = fechaActual.getFullYear();
let mes = fechaActual.getMonth() + 1; // Los meses van de 0 a 11
let dia = fechaActual.getDate();
let horas = fechaActual.getHours();
let minutos = fechaActual.getMinutes();
let segundos = fechaActual.getSeconds();

console.log(`Fecha: ${dia}/${mes}/${anio}`);
console.log(`Hora: ${horas}:${minutos}:${segundos}`);

//getTime me devuelve el timestamp actual en milisegundos desde el 1 de enero de 1970
let fechaActualTimestamp = fechaActual.getTime();
console.log(`Timestamp actual: ${fechaActualTimestamp}`); // Muestra el timestamp actual

let fechaEpoca = new Date(fechaActualTimestamp);
console.log(`Fecha a partir del timestamp: ${fechaEpoca}`); // Muestra la fecha a partir del timestamp

let fechaInicio = new Date(1620000000000); // 1 de junio de 2021
console.log(`Fecha a partir del timestamp: ${fechaInicio}`); // Muestra la fecha a partir del timestamp

/*Operaciones con fechas*/
//Los miliseguntos en un dia son 86400000 (24 horas * 60 minutos * 60 segundos * 1000 milisegundos)

let fechaFutura = new Date();
fechaFutura.setDate(fechaActual.getDate() + 30); // Sumar 30 días
console.log(`Fecha futura (30 días después): ${fechaFutura}`);

let fechaPasada = new Date();
fechaPasada.setMonth(fechaActual.getMonth() - 2); // Restar 2 meses
console.log(`Fecha pasada (2 meses antes): ${fechaPasada}`);

/* Diferencia entre fechas */
let diferenciaMilisegundos = fechaFutura - fechaActual;
let diferenciaDias = Math.floor(diferenciaMilisegundos / 86400000);
console.log(`Diferencia en días entre fecha futura y actual: ${diferenciaDias} días`);



/*****************************************************************/
/*****************************************************************/
console.log('Funciones:')

/****EJEMPLO 1*******/
function saludar(nombre = "Desconocido") {
    return `Hola, ${nombre}!`;
}

let mensajeSaludo = saludar('Juan');
let mensajeSaludo1 = saludar();
console.log(mensajeSaludo); // 'Hola, Juan!'
console.log(mensajeSaludo1); // 'Hola, Juan!'

/****EJEMPLO 2*******/
function sumar(a, b) {
    return a + b;
}
let resultadoSuma = sumar(5, 10);
console.log(`Resultado de la suma: ${resultadoSuma}`); // 'Resultado de la suma: 15'

console.log('Expresiones de Funciones:');

/****EJEMPLO 3*******/
const restar = function(a, b) {
    return a - b;
};
let resultadoResta = restar(10, 4);
console.log(`Resultado de la resta: ${resultadoResta}`); // 'Resultado de la resta: 6'

/****EJEMPLO 4*******/
console.log('Funciones Flecha:');
const multiplicar = (a, b) => a * b;
let resultadoMultiplicacion = multiplicar(3, 7);
console.log(`Resultado de la multiplicación: ${resultadoMultiplicacion}`); // 'Resultado de la multiplicación: 21'

const saludarFlecha = nombre => `Hola, ${nombre}!`;
let mensajeSaludoFlecha = saludarFlecha('Ana');
console.log(mensajeSaludoFlecha); // 'Hola, Ana!'

/*****************************************************************/
/*****************************************************************/
console.log('Objetos:');

let persona = {
    nombre: 'Carlos',
    edad: 30,
    soltero: true, 
    profesion: 'Desarrollador',
    saludar: function() {
        return `Hola, mi nombre es ${this.nombre} y soy ${this.profesion}.`;
    }
};
console.log(persona);
console.log(persona.nombre);
console.log(persona["nombre"]);
persona.edad = 31;
persona["nombre"] = "Luis";
console.log(persona.edad);
console.log(persona.saludar());

//Eliminar propiedad
delete persona.soltero;
console.log(persona);

//Agregar nueva propiedad
persona.pais = 'España';
console.log(persona);

//Recorrer propiedades del objeto
for (let clave in persona) {
    console.log(`${clave}: ${persona[clave]}`);
}

//Los objetos se pasan por refertencia, lo que significa que si asignamos un objeto a otra variable, ambas variables apuntan al mismo objeto en memoria.
let otraPersona = persona;
otraPersona.nombre = 'Miguel';
console.log(persona.nombre); // 'Miguel'

/*****************************************************************/
/*****************************************************************/
console.log('Eventos del DOM:');

//Ejemplo de evento click
// document.body.addEventListener('click', function() {
//     console.log('El cuerpo del documento fue clickeado.');
// });

// document.getElementById("btnClick2").addEventListener("click", function() {
//     alert("Botón clickeado!");
// });

// document.getElementById("btnClick3")
//     .addEventListener("click", function(evento) {
//         alert("Pisicion del clic - X: " + evento.clientX + ", Y: " + evento.clientY);
//     });

/*document.getElementById("miInput")
    .addEventListener("input", function(evento) {
        alert("Valor del input: " + evento.target.value);
    });*/

// document.getElementById("miInput")
//     .addEventListener("keydown", function(evento) { 
//         alert("Valor del input: " + evento.key);
//     });

// document.getElementById("miInput2")
//     .addEventListener("change", function(evento) {
//         alert("Valor cambio a: " + evento.target.value);
//     });

//Evento que se dispara cuando la pagina se ha cargado completamente
// window.addEventListener("load", function(){
//  alert("La página ha cargado completamente.");
// });

/*****************************************************************/
/*****************************************************************/
console.log("Try...Catch:");

try {
    let resultado = JSON.parse('Texto invalido para parsear');    
} catch (error) {
    console.log("Error al parsear JSON: " + error.message);
}finally {
    console.log("Ejecucion del bloque finally");
}


/*****************************************************************/
/*****************************************************************/
