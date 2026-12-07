import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const app = express();

app.use(cors());
app.use(express.json());

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);

app.get('/api/videojuegos', async function(req, res)  {
  const { data, error } = await supabase
    .from('videojuego')
    .select(`
      videojuegoid,
      titulo,
      plataforma,
      calificacion,
      created_at,
      estado ( estadoid, nombre )
    `)
    .order('videojuegoid', { ascending: true });

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

/*
app.get('/api/videojuego-sp', async (req, res) =>{
    const {data, error} = await supabase.rpc('obtener_videojuegos');

    if (error){
        return res.status(500).json ({error: error.message});
    }
    res.json(data)
})
*/

app.get('/api/estado', async (req, res) =>{
const {data, error} = await supabase
.from ('estado')
.select('estadoid, nombre')
.order('estadoid', {ascending: true});

if (error){
    return res.status(500).json({error: error.message});
}
res.json(data);

})

app.post('/api/videojuegos', async function (req, res)  {

  const {titulo, plataforma, estadoid, calificacion } =req.body;
  if (!titulo || !plataforma || !estadoid) {
    return res.status(400).json ({error: 'Los campos titulo, plataforma y estadoid son obligatorios'});
  }
  const {data, error} = await supabase
  .from('videojuego')
  .insert([{titulo, plataforma, estadoid, calificacion}])
  .select();

  if (error){
    return res.status(500).json ({error: error.message});
  }
  res.status(201).json(data[0]);
  
})

app.put('/api/videojuegos/:id', async function (req, res){

  const {id} = req.params;
  const {titulo, plataforma, estadoid,calificacion} = req.body;

  if (!titulo || !plataforma || !estadoid){
    return res.status(400).json({error: 'los campos titulo, plataforma y estado son obligatorios'});
  }
  const {data, error} = await supabase 
  .from ('videojuego')
  .update ({titulo, plataforma, estadoid, calificacion})
  .eq('videojuegoid', id)
  .select()

  if (error){
    return res.status(500).json({error: error.message});
  }
  if (data.length === 0){
    return res.status(404).json({error: 'Videojuego no encontrado'});
  }
  res.json(data[0]);

})

app.delete('/api/videojuegos/:id', async function (req, res){
  
  const {id} = req.params;
  const {data, error} = await supabase
  .from ('videojuego')
  .delete()
  .eq('videojuegoid', id)
  .select();

  if (error){
    return res.status(500).json({error: error.message});
  }
  if (data.length === 0){
    return res.status(404).json({error: 'videojuego no encontrado'});
  }

  res.json ({
    mensaje: 'videojuego eliminado', 
    eliminado: data[0]
  });

});



const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Servidor corriendo en http://localhost: ' + PORT);
});