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

let edad = 20;   
let nota = 75;   
let dia = 4;    

//Verificador de edad
//Pregunta una edad y muestra si es mayor o menor.

if (edad >= 18) {
  console.log("Eres mayor de edad");
}

function verificarEdad(edad) {
  if (edad >= 18) {
    alert("Eres mayor de edad");
  } else {
    alert("Eres menor de edad");
  }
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

// Switch 
//Días de la semana
//Pregunta un número (1–7) y muestra el día de la semana.
switch(dia) {
  case 1: 
    console.log("Lunes"); 
    break;
  case 2: 
    console.log("Martes"); 
    break;
  case 3: 
    console.log("Miércoles"); 
    break;
  case 4: 
    console.log("Jueves"); 
    break;
  case 5: 
    console.log("Viernes"); 
    break;
  case 6: 
    console.log("Sábado"); 
    break;
  case 7: 
    console.log("Domingo"); 
    break;
  default: 
    console.log("Día inválido");
}

//interaccion con hmtl
function cambiarTexto() {
  document.getElementById("mensaje")
  .innerHTML = "Texto cambiado";
}