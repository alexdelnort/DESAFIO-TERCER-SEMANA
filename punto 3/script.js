/**Tabla de multiplicar: Declara una variable con un número (por ejemplo 7) y muestra su tabla de
multiplicar desde el 1 hasta el 10**/


let numero = 7;

for (let i = 1; i <= 10; i++) { // Bucle para iterar del 1 al 10 (el 10 para no alargar la tabla de multiplicar)
    console.log(numero + " x " + i + " = " + (numero * i)); // numero = 7, i = 1,2,3...10 = 7, 14, 21...
}           