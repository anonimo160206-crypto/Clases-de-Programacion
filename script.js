let nombre = "Teresa";
let edad = 30;
edad = 50;
let ciudad = "Santa Cruz";
let saludo = "¡Hola, mundo!";
saludo = "Adios, mundo!";
console.log(nombre, edad, ciudad, saludo);
console.log("Hola " + nombre)

const NOMBRE = "Teresa";

let frase = `Hola soy ${NOMBRE}`;
console.log(frase);

const PI = 3.14159;
console.log(PI);
console.log(PI + 1)
console.log(PI * 2)

let estudiante = true;
let aprobado = false;
console.log(estudiante, aprobado);
console.log("¿Es estudiante?", estudiante);
console.log("¿Está aprobado?", aprobado);

let colores = ["rojo", "verde", "azul"];
console.log(colores[0]);
console.log(colores[1]);
console.log(colores[2]);
console.log(colores.length);

//objeto
const persona = {
    nombre: "Teresa",
    edad:19,
    ciudad:"Santa Cruz",
    estudiante: true
}

console.log(persona);
console.log(persona.nombre);
console.log(persona.estudiante);
