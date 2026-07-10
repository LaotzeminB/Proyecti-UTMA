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
})