const Sequelize = require('sequelize')
const db = require('../models');
const Producto = db.productos;
module.exports = {
   create(req, res) {
    return Producto
    .create({
        nombre_producto: req.body.nombre_producto,
        descripcion: req.body.descripcion,
        precio_unitario: req.body.precio_unitario,
        stock: req.body.stock,
        imagen_url: req.body.imagen_url
        
    })
    .then(Producto => res.status(200).send(Producto))
    .catch(error => res.status(400).send(error));
   },
   list(_,res){
   return Producto.findAll({})
     .then(Producto => res.status(200).send(Producto))
     .catch(error => res.status(400).send(error));
   },
   find (req,res){
    return Producto.findAll({
       where:{
        nombre_producto: req.params.nombre_producto,
       }
    })
    .then(Producto => res.status(200).send(Producto))
    .catch(error => res.status(400).send(error));
   },
   delete(req,res){
    return Producto.destroy({
        where:{
            id: req.params.id
        }
    })
    .then(Producto => res.status(200).send(Producto))
    .catch(error => res.status(400).send(error));
   },
   update(req,res){
    return Producto.update({
     nombre_producto: req.body.nombre_producto,
     descripcion: req.body.descripcion,
     precio_unitario: req.body.precio_unitario,
     stock: req.body.stock,
    
     imagen_url: req.body.imagen_url
    },
    {
        where:{
            id: req.params.id
        }
    })
    .then(Producto => res.status(200).send(Producto))
    .catch(error => res.status(400).send(error));
   }
};

