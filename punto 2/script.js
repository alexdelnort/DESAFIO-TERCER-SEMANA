/**Suma de los primeros N números: Declara una variable con un número (por ejemplo 10) y haz un
ciclo que sume todos los números desde 1 hasta ese número. Muestra el resultado**/

let numero = prompt("Ingrese un número:"); //alerta para que el usuario ingrese un número y gardar en la variable numero

let n = parseInt(numero); //convertir la variable numero a entero y guardarla en la variable n
let suma = 0; //inicializo la variable suma en 0

//recorro los números desde 1 hasta n y los voy sumando

for (let i = 1; i <= n; i++) { 

    suma += i;
}
alert("La suma de los primeros " + n + " números es: " + suma);

/** 
 *   n=5
 *   i=1  suma=0+1=1
 *   i=2  suma=1+2=3
 *   i=3  suma=3+3=6
 *   i=4  suma=6+4=10
 *   i=5  suma=10+5=15
 *   resultado=15 
*/