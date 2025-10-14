//5. ¿Es palíndromo?: Declara una palabra como 'oso' y revisa si se lee igual al derecho y al revés. Si es
//igual, muestra que sí es un palíndromo; si no, muestra que no lo es.

let palabra = "oso"; // Palabra a evaluar
let palabraReversa = palabra.split("").reverse().join(""); // Invierte la palabra

if (palabra === palabraReversa) {
  console.log(palabra + " es un palíndromo");
} else {
  console.log(palabra + " no es un palíndromo");
}

//ahora en un arreglo
let palabras = ["oso", "radar", "hello", "level", "world"]; // Arreglo de palabras 

palabras.forEach(function(palabra) { // Itera sobre cada palabra en el arreglo
  let palabraReversa = palabra.split("").reverse().join(""); // Invierte la palabra

  if (palabra === palabraReversa) {
    console.log(palabra + " es un palíndromo");
  } else {
    console.log(palabra + " no es un palíndromo");
  }
});