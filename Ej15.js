/*Usa includes: Haz un bucle y muestra por consola todos aquellos valores del array que incluyan la palabra "Camiseta".
 Usa la función .includes de javascript.*/

const products = ['Camiseta de Pokemon', 'Pantalón coquinero', 'Gorra de gansta', 'Camiseta de Basket', 'Cinrurón de Orión', 'AC/DC Camiseta']
function incluye(palabra, array){
    let esta=false;
    for (let i=0; i<array.length; i++){
        let elemento = array[i].toLowerCase();
        if (elemento.includes(palabra.toLowerCase())){
            esta=true;
        };
    }
    return esta;
}
console.log(`El array contiene camiseta`, incluye("camiseta", products));
