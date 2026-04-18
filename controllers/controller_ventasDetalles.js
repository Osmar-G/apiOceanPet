const Sequelize = require('sequelize')
const db = require('../models');
const VentasDetalles = db.ventas_detalle;
module.exports = {
   create(req, res) {
    return VentasDetalles
    .create({
        id_venta: req.body.id_venta,
        id_producto: req.body.id_producto,
        precio: req.body.precio,
        cantidad: req.body.cantidad,
        subtotal: req.body.subtotal
       
        
    })
    .then(VentasDetalles => res.status(200).send(VentasDetalles))
    .catch(error => res.status(400).send(error));
   },
   list(_,res){
   return VentasDetalles.findAll({})
     .then(VentasDetalles => res.status(200).send(VentasDetalles))
     .catch(error => res.status(400).send(error));
   },
   find (req,res){
    return VentasDetalles.findAll({
       where:{
        id_venta: req.params.id_venta,
       }
    })
    .then(VentasDetalles => res.status(200).send(VentasDetalles))
    .catch(error => res.status(400).send(error));
   },
   delete(req,res){
    return VentasDetalles.destroy({
        where:{
            id: req.params.id
        }
    })
    .then(VentasDetalles => res.status(200).send(VentasDetalles))
    .catch(error => res.status(400).send(error));
   },
   update(req,res){
    return VentasDetalles.update({
     id_venta: req.body.id_venta,
     id_producto: req.body.id_producto,
     precio: req.body.precio,
     cantidad: req.body.cantidad,
     subtotal: req.body.subtotal
    },
    {
        where:{
            id: req.params.id
        }
    })
    .then(VentasDetalles => res.status(200).send(VentasDetalles))
    .catch(error => res.status(400).send(error));
   }
};

