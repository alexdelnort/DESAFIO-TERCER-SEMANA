/**
 *  Contador de vocales: Declara una palabra como 'murcielago' y cuenta cuántas vocales tiene.
Recorre letra por letra y muestra al final cuántas vocales encontraste.
 */


let palabra = prompt("Por favor, escribe la palabra, para saber la cantidad de vocales:"); //alerta para que el usuario ingrese la palabra y gardar en la variable palabra

let contador = 0;   //inicializo el contador en 0

//recorro la palabra letra por letra

for (let i = 0; i < palabra.length; i++) {   //palabra.length me da la cantidad de letras que tiene la palabra
    let letra = palabra.charAt(i).toLowerCase(); //charAt(i) me da la letra en la posicion i, toLowerCase() convierte la letra a minuscula y guardamos la letra en la variable letra
    if (letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u") { //si la letra es una vocal suma 1 al contador
        contador++;
    }
}
alert("La cantidad de vocales en la palabra es: " + contador); //muestro la cantidad de vocales en la palabra


