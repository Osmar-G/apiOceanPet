module.exports = (app) => {
  app.use('/api/recolecciones', require('./router_recolecciones'));
  app.use('/api/productos', require('./router_productos'));
  app.use('/api/usuarios', require('./router_usuario'));
  app.use('/api/ventas', require('./router_ventas'));
  app.use('/api/ventas-detalles', require('./router_ventasDetalles'));
};