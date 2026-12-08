/*Buscador de nombres: 
Crea una función que reciba por parámetro un array 
y el valor que desea comprobar que existe dentro de dicho array 
- comprueba si existe el elemento, en caso que existan nos devuelve un true 
y la posición de dicho elemento y por la contra un false. 
Puedes usar este array para probar tu función:
*/
const nameFinder = [
  'Jessica',
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];
function finderName(lista, buscar) {
  let index="Nombre no encontrado";
  let found = false;
  for (let i=0;i<lista.length;i++){
    if(buscar==lista[i]){
      index=i+1;
      found=true;
      break;
    }  
  }
  return [found, index];
}
console.log(finderName(nameFinder, "Frank"));
