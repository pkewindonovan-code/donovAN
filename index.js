const express = require('express');
const cors = require('cors');
const db = require('./conexion');

const app = express();
const PORT = process.env.PORT ?? 3127;

app.use(cors());
app.use(express.json());

// función helper para manejar errores
const handleError = (res, error) => {
  console.error(error);
  return res.status(500).json({ error: error.message || error });
};

// ==================== GET ====================
app.get('/categorias', async (req, res) => {
  try {
    const { data, error } = await db
      .from('categoriautos')
      .select();

    if (error) return handleError(res, error);

    res.json(data);
  } catch (err) {
    handleError(res, err);
  }
});

// ==================== POST ====================
app.post('/categorias', async (req, res) => {
  try {
    const { descripcion } = req.body;

    const { data, error } = await db
      .from('categoriautos')
      .insert({ descripcion })
      .select();

    if (error) return handleError(res, error);

    res.json(data);
  } catch (err) {
    handleError(res, err);
  }
});

// ==================== PUT ====================
app.put('/categorias/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { descripcion } = req.body;

    const { data, error } = await db
      .from('categoriautos')
      .update({ descripcion })
      .eq('id_categoria', id)
      .select();

    if (error) return handleError(res, error);

    res.json(data);
  } catch (err) {
    handleError(res, err);
  }
});

// ==================== DELETE ====================
app.delete('/categorias/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await db
      .from('categoriautos')
      .delete()
      .eq('id_categoria', id);

    if (error) return handleError(res, error);

    res.json({ mensaje: 'Categoría eliminada correctamente' });
  } catch (err) {
    handleError(res, err);
  }
});

// ==================== SERVER ====================
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});