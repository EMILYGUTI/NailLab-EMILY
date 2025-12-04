//paso para consumir apis desde el frontend

//1. construir o declarar la direccion del servidor 
//el cliente o frontend se comunica con el backend  o servidor

//2.contrstruir la conexion hacia el api 
//que llamamos peticion 
//3. implementar la conexion  

export async function consumirApi(){
    let url="localhost:8080/registro"
    let peticion={
        method:"POST",
        body:JSON.stringify(datos)
    }//JSON

}
let respuesta=await fetch(url,peticion)
return await respuesta.JSON()