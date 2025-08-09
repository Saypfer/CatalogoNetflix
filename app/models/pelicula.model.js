module.exports = (sequelize, Sequelize) => {
  const Pelicula = sequelize.define("pelicula", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre: {
      type: Sequelize.STRING,
      allowNull: false
    },
    sinopsis: {
      type: Sequelize.TEXT
    },
    actores: {
      type: Sequelize.STRING // se puede agregar cmas para separar
    },
    duracion: {
      type: Sequelize.INTEGER // en minutos
    },
    tipo: {
      type: Sequelize.STRING // "película" o "serie"
    },
    categoria: {
      type: Sequelize.STRING 
    },
    anioLanzamiento: {
      type: Sequelize.INTEGER
    },
    nominaciones: {
      type: Sequelize.INTEGER   //numero denominaciones que ha tenido en premios por ejemplo los "OSCAR"
    }
  });

  return Pelicula;
};
