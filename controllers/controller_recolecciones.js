const Sequelize = require('sequelize')
const db = require('../models');
const Recolecciones = db.recolecciones;
module.exports = {
   create(req, res) {
    return Recolecciones
    .create({
        id_usuario: req.body.id_usuario,
        peso_kg: req.body.peso_kg,
        tipo_material: req.body.tipo_material,
        observaciones: req.body.observaciones
        
        
    })
    .then(Recolecciones => res.status(200).send(Recolecciones))
    .catch(error => res.status(400).send(error));
   },
   list(_,res){
   return Recolecciones.findAll({})
     .then(Recolecciones => res.status(200).send(Recolecciones))
     .catch(error => res.status(400).send(error));
   },
   find (req,res){
    return Recolecciones.findAll({
       where:{
        id: req.params.id,
       }
    })
    .then(Recolecciones => res.status(200).send(Recolecciones))
    .catch(error => res.status(400).send(error));
   },
   delete(req,res){
    return Recolecciones.destroy({
        where:{
            id: req.params.id
        }
    })
    .then(Recolecciones => res.status(200).send(Recolecciones))
    .catch(error => res.status(400).send(error));
   },
   update(req,res){
    return Recolecciones.update({
     id_usuario: req.body.id_usuario,
     peso_kg: req.body.peso_kg,
     tipo_material: req.body.tipo_material,
     observaciones: req.body.observaciones
    },
    {
        where:{
            id: req.params.id
        }
    })
    .then(Recolecciones => res.status(200).send(Recolecciones))
    .catch(error => res.status(400).send(error));
   }
};

