const db = require("../models");
const Pelicula = db.pelicula;

// Crear
exports.create = async (req, res) => {
  try {
    const pelicula = await Pelicula.create(req.body);
    res.status(201).json(pelicula);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Obtener todas
exports.findAll = async (_, res) => {
  const peliculas = await Pelicula.findAll();
  res.json(peliculas);
};

// Obtener por ID
exports.findById = async (req, res) => {
  const pelicula = await Pelicula.findByPk(req.params.id);
  pelicula ? res.json(pelicula) : res.status(404).json({ message: "Pelicula no encontrada" });
};

// Obtener por nombre
exports.findByName = async (req, res) => {
  const nombre = req.params.nombre;
  const peliculas = await Pelicula.findAll({
    where: { nombre }
  });
  peliculas.length > 0
    ? res.json(peliculas)
    : res.status(404).json({ message: "No se encontraron películas con ese nombre" });
};

// Actualizar
exports.update = async (req, res) => {
  const result = await Pelicula.update(req.body, { where: { id: req.params.id } });
  result[0] === 1
    ? res.json({ message: "Pelicula actualizada" })
    : res.status(404).json({ message: "No se pudo actualizar" });
};

// Eliminar
exports.delete = async (req, res) => {
  const result = await Pelicula.destroy({ where: { id: req.params.id } });
  result === 1
    ? res.json({ message: "Pelicula eliminada" })
    : res.status(404).json({ message: "No se pudo eliminar" });
};
