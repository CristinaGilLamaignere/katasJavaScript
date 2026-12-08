/*Valores únicos: Crea una función que reciba por parámetro un array 
y compruebe si existen elementos duplicados, en caso que existan 
los elimina para retornar un array sin los elementos duplicados.
Puedes usar este array para probar tu función:

pista (cuando eliminamos algo de un array, su longitud se verá afectada)*/
let duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda',
  'pasta'
];
function removeDuplicates (param){
  let newArray = [];
  for(let i=0; i<param.length;i++){
    let elem = param[i];
    let elemFound =false;
    for (let j=(i+1); j<param.length; j++){
      if (param[j]==elem){
        elemFound = true;
      }
    }
    if (elemFound==false){
      newArray.push(elem);
    }
  }
  return newArray;
}
duplicates=removeDuplicates(duplicates);
console.log(duplicates);