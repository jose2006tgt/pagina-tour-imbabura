import express from 'express';
import cors from 'cors';
import supabase from './config/supabase.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// 1. GET /tours y GET /tours?buscar=texto
app.get('/tours', async (req, res) => {
  try {
    const { buscar } = req.query;
    let query = supabase.from('tours').select('*').order('id', { ascending: true });

    if (buscar && buscar.trim() !== '') {
      const termino = buscar.trim();
      query = query.or(`nombre.ilike.%${termino}%,canton.ilike.%${termino}%`);
    }

    const { data, error } = await query;
    if (error) return res.status(500).json({ mensaje: error.message });

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ mensaje: 'Error interno del servidor' });
  }
});

// 2. GET /tours/:id
app.get('/tours/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ mensaje: 'ID de tour inválido' });
    }

    const { data, error } = await supabase
      .from('tours')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      return res.status(404).json({ mensaje: 'Tour no encontrado' });
    }

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ mensaje: 'Error interno del servidor' });
  }
});

const IMAGEN_POR_DEFECTO =
  'https://geoparque.imbabura.gob.ec/images/images-geositios/Yahuarcocha/10%20Cesar%20Cotacachi_Paisaje_Laguna%20_Yahuarcocha_1.jpg';

// 3. POST /tours
app.post('/tours', async (req, res) => {
  try {
    const {
      nombre,
      canton,
      tipo,
      precio,
      cupos,
      descripcion,
      imagen_url,
      imagenUrl
    } = req.body;

    if (
      !nombre ||
      !canton ||
      !tipo ||
      precio === undefined ||
      cupos === undefined ||
      !descripcion
    ) {
      return res.status(400).json({ mensaje: 'Todos los campos obligatorios son requeridos' });
    }

    const precioNum = Number(precio);
    const cuposNum = Number(cupos);

    if (Number.isNaN(precioNum) || precioNum < 0 || !Number.isInteger(cuposNum) || cuposNum < 0) {
      return res.status(400).json({ mensaje: 'Precio o cupos inválidos' });
    }

    const imagenLimpia = (imagen_url ?? imagenUrl ?? '').toString().trim();
    const imagenFinal = imagenLimpia || IMAGEN_POR_DEFECTO;

    const { data, error } = await supabase
      .from('tours')
      .insert([{
        nombre: nombre.toString().trim(),
        canton: canton.toString().trim(),
        tipo: tipo.toString().trim(),
        precio: precioNum,
        cupos: cuposNum,
        descripcion: descripcion.toString().trim(),
        imagen_url: imagenFinal
      }])
      .select()
      .single();

    if (error) return res.status(400).json({ mensaje: error.message });

    return res.status(201).json(data);
  } catch (err) {
    return res.status(500).json({ mensaje: 'Error interno del servidor' });
  }
});

// 4. POST /reservas
app.post('/reservas', async (req, res) => {
  try {
    const tourIdRaw = req.body.tour_id ?? req.body.tourId;
    const { nombre, correo, fecha, personas } = req.body;

    if (!tourIdRaw || !nombre || !correo || !fecha || personas === undefined) {
      return res.status(400).json({ mensaje: 'Faltan datos obligatorios para la reserva' });
    }

    const tourId = Number(tourIdRaw);
    const numPersonas = Number(personas);

    if (!Number.isInteger(tourId) || !Number.isInteger(numPersonas) || numPersonas <= 0) {
      return res.status(400).json({ mensaje: 'Datos numéricos de reserva inválidos' });
    }

    const { data: tour, error: tourError } = await supabase
      .from('tours')
      .select('*')
      .eq('id', tourId)
      .single();

    if (tourError || !tour) {
      return res.status(404).json({ mensaje: 'El tour especificado no existe' });
    }

    if (tour.cupos < numPersonas) {
      return res.status(400).json({ mensaje: 'No hay suficientes cupos disponibles' });
    }

    const totalPagar = Number((Number(tour.precio) * numPersonas).toFixed(2));
    const nuevosCupos = tour.cupos - numPersonas;

    const { data: reservaCreada, error: reservaError } = await supabase
      .from('reservas')
      .insert([{
        tour_id: tour.id,
        nombre: nombre.trim(),
        correo: correo.trim(),
        fecha,
        personas: numPersonas,
        total_pagar: totalPagar
      }])
      .select()
      .single();

    if (reservaError) {
      return res.status(400).json({ mensaje: reservaError.message });
    }

    const { error: updateError } = await supabase
      .from('tours')
      .update({ cupos: nuevosCupos })
      .eq('id', tour.id);

    if (updateError) {
      return res.status(500).json({ mensaje: 'Reserva creada, pero falló actualizar los cupos' });
    }

    return res.status(201).json({
      mensaje: 'Reserva realizada con éxito',
      reserva: reservaCreada,
      cuposRestantes: nuevosCupos
    });
  } catch (err) {
    return res.status(500).json({ mensaje: 'Error interno del servidor' });
  }
});

// 5. GET /reservas 
app.get('/reservas', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('reservas')
      .select('*')
      .order('id', { ascending: false });

    if (error) return res.status(500).json({ mensaje: error.message });

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ mensaje: 'Error interno del servidor' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});