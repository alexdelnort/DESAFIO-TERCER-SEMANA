//4. Par o impar: Recorre los números del 1 al 20. Para cada número, muestra si es par o impar.



for (let i = 1; i <= 20; i++) { // Bucle para iterar del 1 al 20
  if (i % 2 === 0) {    // Si el resto de dividir i entre 2 es 0, entonces es par
    console.log(i + " es par"); // Muestra que es par 
  } else {
    console.log(i + " es impar"); // Si no, es impar
  }
}
