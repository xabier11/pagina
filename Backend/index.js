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

app.get('/api/videojuegos', async (req, res) => {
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

app.get('/api/videojuego-sp', async (req, res) =>{
    const {data, error} = await supabase.rpc('obtener_videojuegos');

    if (error){
        return res.status(500).json ({error: error.message});
    }
    res.json(data)
})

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

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Servidor corriendo en http://localhost: ' + PORT);
});