<<<<<<< HEAD
import { mongoose } from "mongoose"; // Libreria para conectar a una base de datos
import { cors } from "cors"; //Libreria para dar seguridad al proyecto
import { dotenv } from "dotenv"; //Libreria para variables de entorno
import { express } from "express"; //Libreria para crear servidores



mongoose.connect(process.env.url_BD) //Conectamos la base de datos
.then(()=>{
    console.log("Funciona chingon la base de datos.")
})
.catch((error) => {
    console.log("Esta madre no jalo.") //Comprobamos conexion
})


const app = express(); //Generamos un servidor local
app.listen(4000, () => {
    console.log("Se escucha el servidor, no se escucha borroso")
=======
import mongoose from "mongoose"; // Libreria para conectar a una base de datos
import cors from "cors"; // Libreria para dar seguridad al proyecto
import express from "express"; // Libreria para variables de entorno
import dotenv from "dotenv"; // Libreria para crear servidores


mongoose.connect(process.env.url_DB)// empieza a procesar el url_DB y conecta la database
.then(() => {// si no hay ningun error
    console.log("funciona de puta madre la database")// se imprime en la terminal
})
.catch((error) => {// si atrapa un error
    console.log("no jala la database papi", error)// se imprime en la terminal y se muestra el error
})// comprobamos conexion


const app = express(); // Generamos un servidor local
app.listen(4000, () =>{// Los servidores se escuchan, por lo general en el puerto 4000
    console.log("Se escucha el servido en el puerto 4000")
>>>>>>> ef15a5495dd05badf10c093088a9a634e2281264
})