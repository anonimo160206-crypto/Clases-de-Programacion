//Funciones

function mostrarMensaje() {
 alert("¡Hola desde el taller de programacion");
}
function saludar() {
 console.log("Hola, bienvenidos!");
}

saludar(); 

function adios(){
    console.log("Adios, hasta luego!");
}
adios();

function saludar(nombre) {
  console.log("Hola " + nombre);
}
saludar("Carlos"); 
saludar("María");

function sumar(a, b) {
  return a + b;
}
let resultado = sumar(3, 5);
console.log("El resultado de la suma es: " + resultado);

function presentarse(nombre, edad) {
  console.log("Me llamo " + nombre +
  " y tengo " + edad + " años");
}

presentarse("Ana", 18);

//Condicionales

if (edad >= 18) {
  console.log("Eres mayor de edad");
}

if (edad >= 18) {
  console.log("Mayor de edad");
} else {
  console.log("Menor de edad");
}

if (nota >= 90) {
 console.log("Excelente");
} else if (nota >= 60) {
 console.log("Aprobado");
} else {
 console.log("Reprobado");
}

//Miemtras

let dia = 4;

switch(dia) {
case 1: console.log("Lunes"); 
case 2: console.log("Martes"); 
case 3: console.log("Miércoles"); 
case 4: console.log("Jueves"); 
case 5: console.log("Viernes"); 
case 6: console.log("Sábado"); 
case 7: console.log("Domingo"); 
default: console.log("Día inválido");
}
