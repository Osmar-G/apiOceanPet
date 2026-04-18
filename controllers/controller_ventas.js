const Sequelize = require('sequelize')
const db = require('../models');
const Ventas = db.ventas;
module.exports = {
   create(req, res) {
    return Ventas
    .create({
        id_usuario: req.body.id_usuario,
        fecha_venta: req.body.fecha_venta
        
    })
    .then(Ventas => res.status(200).send(Ventas))
    .catch(error => res.status(400).send(error));
   },
   list(_,res){
   return Ventas.findAll({})
     .then(Ventas => res.status(200).send(Ventas))
     .catch(error => res.status(400).send(error));
   },
   find (req,res){
    return Ventas.findAll({
       where:{
        id: req.params.id,
       }
    })
    .then(Ventas => res.status(200).send(Ventas))
    .catch(error => res.status(400).send(error));
   },
   delete(req,res){
    return Ventas.destroy({
        where:{
            id: req.params.id
        }
    })
    .then(Ventas => res.status(200).send(Ventas))
    .catch(error => res.status(400).send(error));
   },
   update(req,res){
    return Ventas.update({
     id_usuario: req.body.id_usuario,
     fecha_venta: req.body.fecha_venta
    },
    {
        where:{
            id: req.params.id
        }
    })
    .then(Ventas => res.status(200).send(Ventas))
    .catch(error => res.status(400).send(error));
   }
};

