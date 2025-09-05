import express, { json } from 'express';
const app = express();
const PORT = 3000;

const tarea = [{id:1,nombre:"Junior",descripcion:"haciendo la tarea de desarrollo web"},]

app.use(json());
app.get("/tasks",(req,res)=>{
    res.json(tarea);
})

app.post("/tasks",(req,res)=>{
    const {id,nombre,descripcion} = req.body;
    tarea.push({id,nombre,descripcion});
    res.json({message:"tarea agregada", nombre});
}),

app.put("/tasks/:id",(req,res)=>{ 
    const {id} = req.params;
    const {nombre,descripcion} = req.body;
    const tareaIndex = tarea.findIndex(tarea => tarea.id == id);
    if(tareaIndex !== -1){
        tarea[tareaIndex] = {id, nombre, descripcion};
        res.json({message:"tarea actualizada", tarea:tarea[tareaIndex]});
    }else{
        res.status(404).json({message:"tarea no encontrada"});
    }
})

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});