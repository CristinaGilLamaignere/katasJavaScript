/*Completa la función que tomando dos números como argumento devuelva el más alto.
*/
function getMaxNumber(numberOne , numberTwo) {
  if(typeof(numberOne)!="number"||typeof(numberTwo)!="number"){
    console.log("Es necesario pasar dos números");
    return null;
  }else if (numberOne==numberTwo){
    console.log(`Error: ${numberOne}=${numberTwo}`);
    return null;
  }else if(numberOne>numberTwo){
    console.log(`${numberOne} es el más alto`);
    return numberOne;
  }else if(numberTwo>numberOne){
    console.log(`${numberTwo} es el más alto`);
    return numberTwo;
  }else {
    console.log("Error, caso no contemplado");
    return null;
  }
}
  let a = getMaxNumber(2,2);
  let b = getMaxNumber(2,5);
  let c = getMaxNumber(10,1);
  let d = getMaxNumber(false, true);
  console.log(`Los mayores son ${a}, ${b}, ${c} y ${d}`)