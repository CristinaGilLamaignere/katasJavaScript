// Contador de repeticiones: 
// Crea una función que nos devuelva el número de veces que se repite cada una de las palabras que lo conforma.
//  Puedes usar este array para probar tu función:
const counterWords = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'sleep',
  'code',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'upgrade',
  'code'
];
function repeatCounter(param) {
  let lista = [];
  let palabra;
  let veces;
  for (let i=0;i<counterWords.length; i++){ 
    palabra = counterWords[i];                
    veces=0;
    for (let j=0; j<counterWords.length; j++){
      if(counterWords[j]==palabra){       
        for(let k=0;k<lista.length;k++){  
          if(lista[k].palabra==counterWords[j]){
            lista.splice(k, 1);
          }
        }              
        veces+=1;                                
      }
    }    
    lista.push({ palabra, veces});      
  }
  return lista;
}
console.log(repeatCounter(counterWords));