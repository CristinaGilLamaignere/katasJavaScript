/*Calcular promedio de strings: 
Crea una función que reciba por parámetro un array y cuando es un valor number lo sume
 y de lo contrario cuente la longitud del string y lo sume.
  Puedes usar este array para probar tu función:

pista (typeof)*/
const mixedElements = [6, 1, 'Rayo', 1, null, 'vallecano', '10', 'upgrade', 8, 'hub'];
function sumWord(param) {
  let suma=null;
  for (let i=0;i<param.length;i++){
    let elem = param[i];
    if(typeof(elem)=="number"){
      suma+=elem
    } else if(typeof(elem)=="string"){
      suma+=elem.length;
    } else {
      console.log(`Elemento ${elem} no sumado por no ser número ni cadena`);
    }
  }
  return suma;
}
console.log(sumWord(mixedElements));