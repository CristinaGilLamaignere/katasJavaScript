/*Buscar la palabra más larga:
 Completa la función que tomando un array de strings como argumento devuelva el más largo,
  en caso de que dos strings tenga la misma longitud deberá devolver el primero.
Puedes usar este array para probar tu función:*/
const avengers = ['Hulk', 'Thor', 'IronMan', 'Captain A.', 'Spiderman', 'Captain M.'];
function findLongestWord(param) {
  let mayor = null;
  let indexMayor = null;
  for (let i=0; i< param.length; i++){
    let l = param[i].length;
    if (l>mayor){
      mayor=l;
      indexMayor=i;
    }
  }
  console.log(`La palabra más larga es ${param[indexMayor]}, que tiene ${mayor} caracteres`);
  return param[indexMayor];
}
console.log (findLongestWord(avengers));
avengers.push("Esternocleidomastoideo");
console.log (findLongestWord(avengers));

