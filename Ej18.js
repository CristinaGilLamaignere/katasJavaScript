/*Probando For: 
Usa un bucle for para recorrer todos los destinos del array y
 elimina los elementos que tengan el id 11 y 40. Imprime en un console log el array. 
 Puedes usar este array:*/                                                   
const placesToTravel = [{id: 5, name: 'Japan'}, {id: 11, name: 'Venecia'}, {id: 23, name: 'Murcia'}, {id: 40, name: 'Santander'}, {id: 44, name: 'Filipinas'}, {id: 59, name: 'Madagascar'}]

function quitaElementos(param){
    let nuevoArray = [];
    for (let i=0; i< param.length; i++){
        let lugar = param[i];
        if (lugar.id!=11&&lugar.id!=40){
            nuevoArray.push({id: lugar.id, nombre:lugar.name});
            
        }
    }
    return nuevoArray;
}
console.log (quitaElementos(placesToTravel));