// 1.1 Consigue el valor "HULK" del array de avengers y muestralo por consola.
const avengers = ["HULK", "SPIDERMAN", "BLACK PANTHER"];
console.log ("El primero es " ,  avengers[0]);

// 1.2 Cambia el primer elemento de avengers a "IRONMAN"
avengers[0]="IRONMAN";
for (let i=0; i<avengers.length;i++){
console.log (i+1, "....." ,  avengers[i]);
}

// 1.3 console numero de elementos en el array usando la propiedad correcta de Array.
avengers[0]="HULK";
console.log("El array tiene ", avengers.length, " elementos.");

// 1.4 Añade 2 elementos al array: "Morty" y "Summer". 
avengers.push ("Morty");
avengers.push ("Summer");
console.log("El array tiene ", avengers.length, " elementos.");

// Muestra en consola el último personaje del array
// const rickAndMortyCharacters2 = ["Rick", "Beth", "Jerry"];
// console.log(rickAndMortyCharacters2.findLast((character) => character !==null));
// 1.5 Elimina el último elemento del array y muestra el primero y el último por consola.
const rickAndMortyCharacters = ["Rick", "Beth", "Jerry", "Morty", "Summer", "Lapiz Lopez"];
for (let i=0; i<rickAndMortyCharacters.length;i++){
    console.log(i, ".....", rickAndMortyCharacters[i]);
}
rickAndMortyCharacters.pop();
console.log("El primero ahora es ", rickAndMortyCharacters[0], 
    "\nY el último es ",rickAndMortyCharacters[rickAndMortyCharacters.findLastIndex((character) => character !==null)],
    "\n y la lista completa:");
for (let i=0; i<rickAndMortyCharacters.length;i++){
    console.log(i, "-----", rickAndMortyCharacters[i]);
}

// 1.6 Elimina el segundo elemento del array y muestra el array por consola.
// const rickAndMortyCharacters = ["Rick", "Beth", "Jerry", "Morty", "Summer", "Lapiz Lopez"];
rickAndMortyCharacters.push("Lapiz Lopez");
rickAndMortyCharacters.splice(1,1);
for (let i=0; i<rickAndMortyCharacters.length;i++){
    console.log(i, "***", rickAndMortyCharacters[i]);
}
