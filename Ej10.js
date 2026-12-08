/*Calcular un promedio (media) es una tarea extremadamente común.
Puedes usar este array para probar tu función:*/
const numbers = [12, 21, 38, 5, 45, 37, 6];
function average(param) {
  let suma = null;
  for (let i=0;i<param.length;i++){
    suma+=param[i];
  }
  return suma/param.length;
}
console.log(`El promedio de los ${numbers.length} números del array es ${average(numbers)}`);