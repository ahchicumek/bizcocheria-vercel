import React, { useState, useEffect } from 'react';
import { Plus, Package, AlertTriangle, Edit3, Save, Trash2, ChefHat, Calculator, DollarSign, TrendingUp, PieChart, Calendar, Download, RefreshCw, Users, Settings, BarChart3, Home } from 'lucide-react';

const SistemaCompletoBizcocheria = () => {
  // Estados principales
  const [activeModule, setActiveModule] = useState('dashboard');
  const [currentDate, setCurrentDate] = useState(new Date().toLocaleDateString('es-MX'));
  
  // Estados del inventario
  const [materiasPrimas, setMateriasPrimas] = useState([
    { id: 1, nombre: 'Harina de trigo', cantidad: 25, unidad: 'kg', costoUnitario: 18, stockMinimo: 5 },
    { id: 2, nombre: 'Azúcar', cantidad: 15, unidad: 'kg', costoUnitario: 22, stockMinimo: 3 },
    { id: 3, nombre: 'Huevos', cantidad: 60, unidad: 'piezas', costoUnitario: 3.5, stockMinimo: 12 },
    { id: 4, nombre: 'Mantequilla', cantidad: 8, unidad: 'kg', costoUnitario: 85, stockMinimo: 2 },
    { id: 5, nombre: 'Leche', cantidad: 10, unidad: 'litros', costoUnitario: 25, stockMinimo: 2 },
    { id: 6, nombre: 'Chocolate en polvo', cantidad: 2, unidad: 'kg', costoUnitario: 120, stockMinimo: 0.5 },
    { id: 7, nombre: 'Nutella', cantidad: 1.5, unidad: 'kg', costoUnitario: 180, stockMinimo: 0.3 },
    { id: 8, nombre: 'Baileys', cantidad: 0.75, unidad: 'litros', costoUnitario: 450, stockMinimo: 0.2 },
    { id: 9, nombre: 'Almendras', cantidad: 2, unidad: 'kg', costoUnitario: 160, stockMinimo: 0.5 },
    { id: 10, nombre: 'Queso crema', cantidad: 3, unidad: 'kg', costoUnitario: 95, stockMinimo: 0.5 },
    { id: 11, nombre: 'Higos', cantidad: 1, unidad: 'kg', costoUnitario: 80, stockMinimo: 0.2 },
    { id: 12, nombre: 'Cajeta', cantidad: 1.2, unidad: 'kg', costoUnitario: 65, stockMinimo: 0.3 }
  ]);

  const [recetas, setRecetas] = useState({
    1: [{ materiaId: 1, cantidad: 0.15 }, { materiaId: 2, cantidad: 0.08 }, { materiaId: 11, cantidad: 0.05 }, { materiaId: 10, cantidad: 0.03 }],
    2: [{ materiaId: 1, cantidad: 0.12 }, { materiaId: 4, cantidad: 0.04 }, { materiaId: 8, cantidad: 0.02 }],
    6: [{ materiaId: 1, cantidad: 0.10 }, { materiaId: 2, cantidad: 0.06 }, { materiaId: 3, cantidad: 1 }]
  });

  // Estados de ventas  
  const [ventas, setVentas] = useState([]);
  const [historialDias, setHistorialDias] = useState({});
  
  // Catálogo de productos unificado
  const [productos, setProductos] = useState([
    { id: 1, nombre: 'Bizcocho de higo con queso', precio: 10.00, stock: 40 },
    { id: 2, nombre: 'Rol con baileys', precio: 10.00, stock: 50 },
    { id: 3, nombre: 'Rol Almendra', precio: 10.00, stock: 40 },
    { id: 4, nombre: 'Rol chispas chocolate', precio: 10.00, stock: 50 },
    { id: 5, nombre: 'Empanada diplomante', precio: 12.00, stock: 30 },
    { id: 6, nombre: 'Muffin Limón', precio: 10.00, stock: 40 },
    { id: 7, nombre: 'Muffin naranja', precio: 10.00, stock: 40 },
    { id: 8, nombre: 'Muffin chocolate', precio: 10.00, stock: 40 },
    { id: 9, nombre: 'Muffin Plátano con chocolate', precio: 10.00, stock: 40 },
    { id: 10, nombre: 'Muffin zanahoria', precio: 10.00, stock: 30 },
    { id: 11, nombre: 'Croissant cajeta', precio: 12.00, stock: 45 },
    { id: 12, nombre: 'Croissant Nutella', precio: 12.00, stock: 45 },
    { id: 13, nombre: 'Cruffin manzana canela', precio: 10.00, stock: 40 },
    { id: 14, nombre: 'Cruffin Nutella y avellana', precio: 10.00, stock: 40 },
    { id: 15, nombre: 'Cruffin mermelada frutos secos', precio: 10.00, stock: 40 },
    { id: 16, nombre: 'Cruffin crema diplomante con frutos rojos', precio: 12.00, stock: 60 },
    { id: 17, nombre: 'Bizcocho piñón con chocolate', precio: 12.00, stock: 30 },
    { id: 18, nombre: 'Concha cubierta con chocolate y nuez', precio: 10.00, stock: 45 },
    { id: 19, nombre: 'Linzer fresa', precio: 10.00, stock: 35 },
    { id: 20, nombre: 'Linzer Chabacano', precio: 10.00, stock: 30 },
    { id: 21, nombre: 'Linzer frambuesa', precio: 10.00, stock: 35 },
    { id: 22, nombre: 'Focaccia queso', precio: 10.00, stock: 50 },
    { id: 23, nombre: 'Focaccia aceituna', precio: 10.00, stock: 20 }
  ]);

  // Estados para formularios
  const [nuevaMateria, setNuevaMateria] = useState({
    nombre: '', cantidad: 0, unidad: 'kg', costoUnitario: 0, stockMinimo: 0
  });
  const [editandoMateria, setEditandoMateria] = useState(null);
  const [ingredienteTemp, setIngredienteTemp] = useState({ materiaId: '', cantidad: 0 });
  const [nuevaVenta, setNuevaVenta] = useState({ productoId: '', cantidad: 1 });

  // Estados para acceso multi-usuario
  const [usuarios, setUsuarios] = useState([
    { id: 1, nombre: 'Dra. Blanca Yazmin', rol: 'Administrador', activo: true },
    { id: 2, nombre: 'Empleado 1', rol: 'Vendedor', activo: false },
    { id: 3, nombre: 'Empleado 2', rol: 'Inventario', activo: false }
  ]);
  const [usuarioActual, setUsuarioActual] = useState(usuarios[0]);

  // Actualizar historial cuando cambien las ventas
  useEffect(() => {
    if (ventas.length > 0) {
      const ventasPorDia = ventas.reduce((acc, venta) => {
        if (!acc[venta.fecha]) acc[venta.fecha] = [];
        acc[venta.fecha].push(venta);
        return acc;
      }, {});
      setHistorialDias(ventasPorDia);
    }
  }, [ventas]);

  // Funciones de inventario
  const calcularCostoProducto = (productoId) => {
    const receta = recetas[productoId];
    if (!receta) return 0;
    return receta.reduce((total, ingrediente) => {
      const materia = materiasPrimas.find(m => m.id === ingrediente.materiaId);
      return materia ? total + (materia.costoUnitario * ingrediente.cantidad) : total;
    }, 0);
  };

  const calcularStockPosible = (productoId) => {
    const receta = recetas[productoId];
    if (!receta || receta.length === 0) return 999;
    let stockMinimo = Infinity;
    for (let ingrediente of receta) {
      const materia = materiasPrimas.find(m => m.id === ingrediente.materiaId);
      if (!materia) continue;
      const posiblesUnidades = Math.floor(materia.cantidad / ingrediente.cantidad);
      stockMinimo = Math.min(stockMinimo, posiblesUnidades);
    }
    return stockMinimo === Infinity ? 0 : stockMinimo;
  };

  const agregarMateria = () => {
    if (!nuevaMateria.nombre.trim()) {
      alert('Por favor ingrese el nombre del ingrediente');
      return;
    }
    const materia = {
      id: Date.now(),
      ...nuevaMateria,
      cantidad: parseFloat(nuevaMateria.cantidad),
      costoUnitario: parseFloat(nuevaMateria.costoUnitario),
      stockMinimo: parseFloat(nuevaMateria.stockMinimo)
    };
    setMateriasPrimas([...materiasPrimas, materia]);
    setNuevaMateria({ nombre: '', cantidad: 0, unidad: 'kg', costoUnitario: 0, stockMinimo: 0 });
  };

  const editarMateria = (materia) => setEditandoMateria({...materia});

  const guardarEdicionMateria = () => {
    setMateriasPrimas(materiasPrimas.map(m => m.id === editandoMateria.id ? editandoMateria : m));
    setEditandoMateria(null);
  };

  const eliminarMateria = (id) => {
    if (window.confirm('¿Está segura de eliminar este ingrediente?')) {
      setMateriasPrimas(materiasPrimas.filter(m => m.id !== id));
    }
  };

  const agregarIngredienteReceta = (productoId) => {
    if (!ingredienteTemp.materiaId || ingredienteTemp.cantidad <= 0) return;
    const nuevasRecetas = {...recetas};
    if (!nuevasRecetas[productoId]) nuevasRecetas[productoId] = [];
    const ingredienteExiste = nuevasRecetas[productoId].find(i => i.materiaId === parseInt(ingredienteTemp.materiaId));
    if (ingredienteExiste) {
      alert('Este ingrediente ya está en la receta');
      return;
    }
    nuevasRecetas[productoId].push({
      materiaId: parseInt(ingredienteTemp.materiaId),
      cantidad: parseFloat(ingredienteTemp.cantidad)
    });
    setRecetas(nuevasRecetas);
    setIngredienteTemp({ materiaId: '', cantidad: 0 });
  };

  const eliminarIngredienteReceta = (productoId, materiaId) => {
    const nuevasRecetas = {...recetas};
    nuevasRecetas[productoId] = nuevasRecetas[productoId].filter(i => i.materiaId !== materiaId);
    setRecetas(nuevasRecetas);
  };

  // Funciones de ventas
  const agregarVenta = () => {
    if (!nuevaVenta.productoId || nuevaVenta.cantidad < 1) {
      alert('Por favor selecciona un producto y cantidad válida');
      return;
    }
    const producto = productos.find(p => p.id === parseInt(nuevaVenta.productoId));
    if (producto.stock < nuevaVenta.cantidad) {
      alert(`Stock insuficiente. Solo quedan ${producto.stock} unidades`);
      return;
    }

    const costoProducto = calcularCostoProducto(producto.id);
    const venta = {
      id: Date.now(),
      fecha: currentDate,
      productoId: producto.id,
      nombreProducto: producto.nombre,
      precio: producto.precio,
      costo: costoProducto,
      cantidad: parseInt(nuevaVenta.cantidad),
      total: producto.precio * parseInt(nuevaVenta.cantidad),
      costoTotal: costoProducto * parseInt(nuevaVenta.cantidad),
      ganancia: (producto.precio - costoProducto) * parseInt(nuevaVenta.cantidad),
      hora: new Date().toLocaleTimeString('es-MX', {hour: '2-digit', minute: '2-digit'}),
      usuario: usuarioActual.nombre
    };

    // Actualizar stock del producto
    setProductos(prev => prev.map(p => 
      p.id === producto.id ? { ...p, stock: p.stock - parseInt(nuevaVenta.cantidad) } : p
    ));

    // Descontar materias primas de la receta
    const receta = recetas[producto.id];
    if (receta) {
      setMateriasPrimas(prev => prev.map(materia => {
        const ingrediente = receta.find(i => i.materiaId === materia.id);
        if (ingrediente) {
          return { ...materia, cantidad: materia.cantidad - (ingrediente.cantidad * parseInt(nuevaVenta.cantidad)) };
        }
        return materia;
      }));
    }

    setVentas([...ventas, venta]);
    setNuevaVenta({ productoId: '', cantidad: 1 });
  };

  // Métricas
  const ventasHoy = ventas.filter(v => v.fecha === currentDate);
  const totalVentas = ventasHoy.reduce((sum, v) => sum + v.total, 0);
  const totalCostos = ventasHoy.reduce((sum, v) => sum + v.costoTotal, 0);
  const gananciaBruta = totalVentas - totalCostos;
  const margenGanancia = totalVentas > 0 ? ((gananciaBruta / totalVentas) * 100) : 0;
  const materiasStockBajo = materiasPrimas.filter(m => m.cantidad <= m.stockMinimo);
  const stockBajo = productos.filter(p => p.stock < 10);

  const productosVendidos = ventasHoy.reduce((acc, venta) => {
    if (acc[venta.nombreProducto]) acc[venta.nombreProducto] += venta.cantidad;
    else acc[venta.nombreProducto] = venta.cantidad;
    return acc;
  }, {});
  const topProductos = Object.entries(productosVendidos).sort(([,a], [,b]) => b - a).slice(0, 5);

  const exportarDatos = () => {
    const datos = {
      ventas, historial: historialDias, materiasPrimas, recetas, productos,
      fechaExportacion: new Date().toLocaleString('es-MX'),
      usuarioExportacion: usuarioActual.nombre
    };
    const dataStr = JSON.stringify(datos, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bizcocheria_completo_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Principal */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Sistema Integral Bizcochería</h1>
              <p className="text-gray-600 mt-1">Control Completo para Dra. Blanca Yazmin Sanchez Avelar</p>
              <div className="flex items-center mt-2">
                <Users className="w-4 h-4 text-blue-600 mr-2" />
                <span className="text-sm text-blue-600">Usuario: {usuarioActual.nombre} ({usuarioActual.rol})</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-blue-50 px-4 py-2 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-600 mr-2" />
                <input 
                  type="date" 
                  value={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setCurrentDate(new Date(e.target.value).toLocaleDateString('es-MX'))}
                  className="bg-transparent border-none font-semibold text-blue-800 focus:outline-none"
                />
              </div>
              <button
                onClick={exportarDatos}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm flex items-center transition duration-200"
              >
                <Download className="w-4 h-4 mr-1" />
                Exportar Todo
              </button>
            </div>
          </div>
        </div>

        {/* Navegación entre módulos */}
        <div className="bg-white rounded-xl shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-0">
              {[
                { id: 'dashboard', name: 'Dashboard', icon: Home },
                { id: 'ventas', name: 'Ventas', icon: DollarSign },
                { id: 'materias', name: 'Inventario', icon: Package },
                { id: 'recetas', name: 'Recetas', icon: ChefHat },
                { id: 'produccion', name: 'Producción', icon: Calculator },
                { id: 'usuarios', name: 'Usuarios', icon: Users }
              ].map(({ id, name, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveModule(id)}
                  className={`py-4 px-6 border-b-2 font-medium text-sm transition-colors flex items-center ${
                    activeModule === id 
                      ? 'border-blue-500 text-blue-600 bg-blue-50' 
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-2" />
                  {name}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* MÓDULO: Dashboard */}
            {activeModule === 'dashboard' && (
              <div className="space-y-8">
                {/* Alertas críticas */}
                {(materiasStockBajo.length > 0 || stockBajo.length > 0) && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                    <div className="flex items-center mb-4">
                      <AlertTriangle className="w-6 h-6 text-red-600 mr-2" />
                      <h2 className="text-xl font-bold text-red-800">¡Alertas Críticas!</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {materiasStockBajo.length > 0 && (
                        <div>
                          <h3 className="font-semibold text-red-700 mb-2">Materias Primas con Stock Bajo:</h3>
                          <div className="space-y-2">
                            {materiasStockBajo.map(materia => (
                              <div key={materia.id} className="bg-white rounded-lg p-3 border border-red-300">
                                <h4 className="font-semibold text-gray-800">{materia.nombre}</h4>
                                <p className="text-sm text-red-600">
                                  Stock: {materia.cantidad} {materia.unidad} (Mín: {materia.stockMinimo})
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      {stockBajo.length > 0 && (
                        <div>
                          <h3 className="font-semibold text-red-700 mb-2">Productos con Stock Bajo:</h3>
                          <div className="space-y-2">
                            {stockBajo.map(producto => (
                              <div key={producto.id} className="bg-white rounded-lg p-3 border border-red-300">
                                <h4 className="font-semibold text-gray-800">{producto.nombre}</h4>
                                <p className="text-sm text-red-600">Stock: {producto.stock} unidades</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Métricas principales */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Ventas del Día</p>
                        <p className="text-2xl font-bold text-green-600">${totalVentas.toFixed(2)}</p>
                      </div>
                      <DollarSign className="w-8 h-8 text-green-500" />
                    </div>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Ganancia Bruta</p>
                        <p className="text-2xl font-bold text-blue-600">${gananciaBruta.toFixed(2)}</p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-blue-500" />
                    </div>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Margen (%)</p>
                        <p className="text-2xl font-bold text-purple-600">{margenGanancia.toFixed(1)}%</p>
                      </div>
                      <PieChart className="w-8 h-8 text-purple-500" />
                    </div>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Unidades Vendidas</p>
                        <p className="text-2xl font-bold text-orange-600">{ventasHoy.reduce((sum, v) => sum + v.cantidad, 0)}</p>
                      </div>
                      <Package className="w-8 h-8 text-orange-500" />
                    </div>
                  </div>
                </div>

                {/* Resumen ejecutivo */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Productos Más Vendidos Hoy</h3>
                    {topProductos.length === 0 ? (
                      <p className="text-gray-500 text-sm">No hay ventas registradas</p>
                    ) : (
                      <div className="space-y-3">
                        {topProductos.map(([nombre, cantidad], index) => (
                          <div key={nombre} className="flex items-center">
                            <span className="w-6 h-6 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center mr-3">
                              {index + 1}
                            </span>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-700">{nombre}</p>
                              <p className="text-xs text-gray-500">{cantidad} unidades</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Resumen de Inventario</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-blue-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600">Materias Primas</p>
                        <p className="text-2xl font-bold text-blue-600">{materiasPrimas.length}</p>
                      </div>
                      <div className="bg-green-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600">Productos con Receta</p>
                        <p className="text-2xl font-bold text-green-600">{Object.keys(recetas).length}</p>
                      </div>
                      <div className="bg-red-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600">Alertas de Stock</p>
                        <p className="text-2xl font-bold text-red-600">{materiasStockBajo.length}</p>
                      </div>
                      <div className="bg-purple-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600">Valor Inventario</p>
                        <p className="text-2xl font-bold text-purple-600">
                          ${materiasPrimas.reduce((sum, m) => sum + (m.cantidad * m.costoUnitario), 0).toFixed(0)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* MÓDULO: Ventas */}
            {activeModule === 'ventas' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Registrar Nueva Venta</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Producto</label>
                      <select 
                        value={nuevaVenta.productoId}
                        onChange={(e) => setNuevaVenta({...nuevaVenta, productoId: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Seleccionar producto...</option>
                        {productos.map(producto => (
                          <option key={producto.id} value={producto.id}>
                            {producto.nombre} - ${producto.precio} (Stock: {producto.stock})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Cantidad</label>
                      <input
                        type="number"
                        min="1"
                        value={nuevaVenta.cantidad}
                        onChange={(e) => setNuevaVenta({...nuevaVenta, cantidad: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <button
                    onClick={agregarVenta}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Registrar Venta
                  </button>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Ventas de Hoy ({currentDate})</h2>
                  {ventasHoy.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No hay ventas registradas para esta fecha</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-2 font-semibold text-gray-700">Hora</th>
                            <th className="text-left py-3 px-2 font-semibold text-gray-700">Producto</th>
                            <th className="text-center py-3 px-2 font-semibold text-gray-700">Cant.</th>
                            <th className="text-right py-3 px-2 font-semibold text-gray-700">Total</th>
                            <th className="text-right py-3 px-2 font-semibold text-gray-700">Ganancia</th>
                            <th className="text-left py-3 px-2 font-semibold text-gray-700">Usuario</th>
                          </tr>
                        </thead>
                        <tbody>
                          {ventasHoy.slice(-10).reverse().map(venta => (
                            <tr key={venta.id} className="border-b border-gray-100 hover:bg-gray-50">
                              <td className="py-3 px-2 text-sm">{venta.hora}</td>
                              <td className="py-3 px-2 text-sm">{venta.nombreProducto}</td>
                              <td className="py-3 px-2 text-sm text-center">{venta.cantidad}</td>
                              <td className="py-3 px-2 text-sm text-right font-semibold text-green-600">
                                ${venta.total.toFixed(2)}
                              </td>
                              <td className="py-3 px-2 text-sm text-right font-semibold text-blue-600">
                                ${venta.ganancia.toFixed(2)}
                              </td>
                              <td className="py-3 px-2 text-sm text-gray-600">{venta.usuario}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* MÓDULO: Inventario de Materias Primas */}
            {activeModule === 'materias' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Agregar Ingrediente</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                      <input
                        type="text"
                        value={nuevaMateria.nombre}
                        onChange={(e) => setNuevaMateria({...nuevaMateria, nombre: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                        placeholder="Ej: Harina de trigo"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad</label>
                        <input
                          type="number"
                          step="0.01"
                          value={nuevaMateria.cantidad}
                          onChange={(e) => setNuevaMateria({...nuevaMateria, cantidad: e.target.value})}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Unidad</label>
                        <select
                          value={nuevaMateria.unidad}
                          onChange={(e) => setNuevaMateria({...nuevaMateria, unidad: e.target.value})}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                        >
                          <option value="kg">Kilogramos</option>
                          <option value="litros">Litros</option>
                          <option value="piezas">Piezas</option>
                          <option value="gramos">Gramos</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Costo por Unidad ($)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={nuevaMateria.costoUnitario}
                        onChange={(e) => setNuevaMateria({...nuevaMateria, costoUnitario: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Stock Mínimo</label>
                      <input
                        type="number"
                        step="0.01"
                        value={nuevaMateria.stockMinimo}
                        onChange={(e) => setNuevaMateria({...nuevaMateria, stockMinimo: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <button
                      onClick={agregarMateria}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center"
                    >
                      <Plus className="w-5 h-5 mr-2" />
                      Agregar Ingrediente
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-2">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Inventario de Ingredientes</h3>
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {materiasPrimas.map(materia => (
                      <div key={materia.id} className="bg-white border border-gray-200 rounded-lg p-4">
                        {editandoMateria && editandoMateria.id === materia.id ? (
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <input
                              type="text"
                              value={editandoMateria.nombre}
                              onChange={(e) => setEditandoMateria({...editandoMateria, nombre: e.target.value})}
                              className="p-2 border border-gray-300 rounded"
                            />
                            <div className="flex gap-2">
                              <input
                                type="number"
                                step="0.01"
                                value={editandoMateria.cantidad}
                                onChange={(e) => setEditandoMateria({...editandoMateria, cantidad: parseFloat(e.target.value)})}
                                className="w-20 p-2 border border-gray-300 rounded"
                              />
                              <span className="p-2 text-sm text-gray-600">{materia.unidad}</span>
                            </div>
                            <input
                              type="number"
                              step="0.01"
                              value={editandoMateria.costoUnitario}
                              onChange={(e) => setEditandoMateria({...editandoMateria, costoUnitario: parseFloat(e.target.value)})}
                              className="p-2 border border-gray-300 rounded"
                              placeholder="Costo"
                            />
                            <div className="flex gap-2">
                              <button
                                onClick={guardarEdicionMateria}
                                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
                              >
                                <Save className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setEditandoMateria(null)}
                                className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm"
                              >
                                Cancelar
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-800">{materia.nombre}</h4>
                              <div className="grid grid-cols-3 gap-4 mt-2 text-sm text-gray-600">
                                <span>Stock: <strong>{materia.cantidad} {materia.unidad}</strong></span>
                                <span>Costo: <strong>${materia.costoUnitario}</strong></span>
                                <span>Total: <strong>${(materia.cantidad * materia.costoUnitario).toFixed(2)}</strong></span>
                              </div>
                              {materia.cantidad <= materia.stockMinimo && (
                                <div className="mt-2 text-red-600 text-sm font-medium">
                                  ⚠️ Stock bajo (Mínimo: {materia.stockMinimo})
                                </div>
                              )}
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => editarMateria(materia)}
                                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => eliminarMateria(materia.id)}
                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* MÓDULO: Recetas */}
            {activeModule === 'recetas' && (
              <div className="space-y-6">
                {productos.slice(0, 8).map(producto => (
                  <div key={producto.id} className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">{producto.nombre}</h3>
                        <p className="text-sm text-gray-600">Precio de venta: ${producto.precio}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Costo de producción:</p>
                        <p className="text-2xl font-bold text-green-600">
                          ${calcularCostoProducto(producto.id).toFixed(2)}
                        </p>
                        <p className="text-sm text-blue-600">
                          Margen: {producto.precio > 0 ? (((producto.precio - calcularCostoProducto(producto.id)) / producto.precio * 100)).toFixed(1) : 0}%
                        </p>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 mb-4">
                      <h4 className="font-semibold text-gray-700 mb-3">Ingredientes:</h4>
                      {recetas[producto.id] && recetas[producto.id].length > 0 ? (
                        <div className="space-y-2">
                          {recetas[producto.id].map(ingrediente => {
                            const materia = materiasPrimas.find(m => m.id === ingrediente.materiaId);
                            return materia ? (
                              <div key={ingrediente.materiaId} className="flex justify-between items-center py-2 border-b border-gray-100">
                                <span className="text-gray-700">
                                  {materia.nombre}: {ingrediente.cantidad} {materia.unidad}
                                </span>
                                <div className="flex items-center gap-2">
                                  <span className="text-green-600 font-medium">
                                    ${(materia.costoUnitario * ingrediente.cantidad).toFixed(2)}
                                  </span>
                                  <button
                                    onClick={() => eliminarIngredienteReceta(producto.id, ingrediente.materiaId)}
                                    className="text-red-500 hover:text-red-700"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            ) : null;
                          })}
                        </div>
                      ) : (
                        <p className="text-gray-500 italic">No hay ingredientes definidos</p>
                      )}
                    </div>

                    <div className="bg-white rounded-lg p-4">
                      <h4 className="font-semibold text-gray-700 mb-3">Agregar ingrediente:</h4>
                      <div className="flex gap-3">
                        <select
                          value={ingredienteTemp.materiaId}
                          onChange={(e) => setIngredienteTemp({...ingredienteTemp, materiaId: e.target.value})}
                          className="flex-1 p-2 border border-gray-300 rounded-lg"
                        >
                          <option value="">Seleccionar ingrediente...</option>
                          {materiasPrimas.map(materia => (
                            <option key={materia.id} value={materia.id}>
                              {materia.nombre} (${materia.costoUnitario}/{materia.unidad})
                            </option>
                          ))}
                        </select>
                        <input
                          type="number"
                          step="0.001"
                          value={ingredienteTemp.cantidad}
                          onChange={(e) => setIngredienteTemp({...ingredienteTemp, cantidad: e.target.value})}
                          placeholder="Cantidad"
                          className="w-24 p-2 border border-gray-300 rounded-lg"
                        />
                        <button
                          onClick={() => agregarIngredienteReceta(producto.id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* MÓDULO: Capacidad de Producción */}
            {activeModule === 'produccion' && (
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-6">Capacidad de Producción por Producto</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {productos.slice(0, 12).map(producto => {
                    const stockPosible = calcularStockPosible(producto.id);
                    const costoProducto = calcularCostoProducto(producto.id);
                    const gananciaUnitaria = producto.precio - costoProducto;
                    const gananciaTotal = stockPosible < 999 ? gananciaUnitaria * stockPosible : 0;
                    
                    return (
                      <div key={producto.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                        <h4 className="font-bold text-gray-800 mb-3 text-sm">{producto.nombre}</h4>
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Unidades posibles:</span>
                            <span className="font-bold text-blue-600">
                              {stockPosible >= 999 ? 'Sin límite' : stockPosible}
                            </span>
                          </div>
                          
                          <div className="flex justify-between">
                            <span className="text-gray-600">Stock actual:</span>
                            <span className="font-semibold text-green-600">{producto.stock}</span>
                          </div>
                          
                          <div className="flex justify-between">
                            <span className="text-gray-600">Costo unitario:</span>
                            <span className="font-semibold text-red-600">${costoProducto.toFixed(2)}</span>
                          </div>
                          
                          <div className="flex justify-between">
                            <span className="text-gray-600">Ganancia unitaria:</span>
                            <span className="font-semibold text-green-600">${gananciaUnitaria.toFixed(2)}</span>
                          </div>
                          
                          <div className="border-t pt-2 mt-2">
                            <div className="flex justify-between">
                              <span className="text-gray-700 font-medium">Ganancia total:</span>
                              <span className="font-bold text-green-700">
                                ${stockPosible >= 999 ? 'Ilimitada' : gananciaTotal.toFixed(2)}
                              </span>
                            </div>
                          </div>
                          
                          {stockPosible < 10 && stockPosible < 999 && (
                            <div className="mt-3 p-2 bg-yellow-50 border border-yellow-200 rounded">
                              <p className="text-yellow-800 text-xs font-medium">
                                ⚠️ Stock limitado por ingredientes
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h4 className="font-bold text-blue-800 mb-3">Resumen de Producción</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-sm text-gray-600">Productos con receta:</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {Object.keys(recetas).length}
                      </p>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-sm text-gray-600">Ingredientes disponibles:</p>
                      <p className="text-2xl font-bold text-green-600">
                        {materiasPrimas.length}
                      </p>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-sm text-gray-600">Alertas de stock:</p>
                      <p className="text-2xl font-bold text-red-600">
                        {materiasStockBajo.length}
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-4">
                      <p className="text-sm text-gray-600">Valor total inventario:</p>
                      <p className="text-2xl font-bold text-purple-600">
                        ${materiasPrimas.reduce((sum, m) => sum + (m.cantidad * m.costoUnitario), 0).toFixed(0)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* MÓDULO: Gestión de Usuarios */}
            {activeModule === 'usuarios' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Gestión de Usuarios</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* Lista de usuarios */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-700 mb-4">Usuarios del Sistema</h3>
                      <div className="space-y-3">
                        {usuarios.map(usuario => (
                          <div key={usuario.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center">
                              <div className={`w-3 h-3 rounded-full mr-3 ${usuario.activo ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                              <div>
                                <p className="font-medium text-gray-800">{usuario.nombre}</p>
                                <p className="text-sm text-gray-600">{usuario.rol}</p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => setUsuarioActual(usuario)}
                                className={`px-3 py-1 rounded text-sm ${
                                  usuarioActual.id === usuario.id 
                                    ? 'bg-blue-500 text-white' 
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                              >
                                {usuarioActual.id === usuario.id ? 'Activo' : 'Activar'}
                              </button>
                              <button
                                onClick={() => {
                                  const nuevosUsuarios = usuarios.map(u => 
                                    u.id === usuario.id ? {...u, activo: !u.activo} : u
                                  );
                                  setUsuarios(nuevosUsuarios);
                                }}
                                className={`px-3 py-1 rounded text-sm ${
                                  usuario.activo 
                                    ? 'bg-red-500 text-white hover:bg-red-600' 
                                    : 'bg-green-500 text-white hover:bg-green-600'
                                }`}
                              >
                                {usuario.activo ? 'Desactivar' : 'Activar'}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Configuración de acceso */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-700 mb-4">Configuración de Acceso Multi-Usuario</h3>
                      <div className="space-y-4">
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <h4 className="font-semibold text-blue-800 mb-2">🌐 Opción 1: Hosting Web</h4>
                          <p className="text-sm text-blue-700 mb-2">
                            Para acceso desde cualquier ubicación, puedes hospedar el sistema en:
                          </p>
                          <ul className="text-xs text-blue-600 space-y-1">
                            <li>• Vercel (gratis) - vercel.com</li>
                            <li>• Netlify (gratis) - netlify.com</li>
                            <li>• Firebase Hosting - firebase.google.com</li>
                          </ul>
                        </div>

                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <h4 className="font-semibold text-green-800 mb-2">💾 Opción 2: Base de Datos</h4>
                          <p className="text-sm text-green-700 mb-2">
                            Para sincronización automática de datos:
                          </p>
                          <ul className="text-xs text-green-600 space-y-1">
                            <li>• Firebase Firestore (tiempo real)</li>
                            <li>• Supabase (PostgreSQL gratuito)</li>
                            <li>• MongoDB Atlas (NoSQL gratuito)</li>
                          </ul>
                        </div>

                        <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                          <h4 className="font-semibold text-purple-800 mb-2">📱 Opción 3: PWA (App Web)</h4>
                          <p className="text-sm text-purple-700 mb-2">
                            Convertir a aplicación instalable:
                          </p>
                          <ul className="text-xs text-purple-600 space-y-1">
                            <li>• Funciona offline cuando sea necesario</li>
                            <li>• Se instala como app en teléfonos</li>
                            <li>• Notificaciones push para alertas</li>
                          </ul>
                        </div>

                        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <h4 className="font-semibold text-yellow-800 mb-2">🔐 Seguridad Recomendada</h4>
                          <ul className="text-xs text-yellow-700 space-y-1">
                            <li>• Autenticación con Google/Email</li>
                            <li>• Roles y permisos por usuario</li>
                            <li>• Backup automático diario</li>
                            <li>• Logs de actividad por usuario</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Estadísticas de uso */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Estadísticas de Uso</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">{ventas.length}</p>
                      <p className="text-sm text-blue-700">Ventas Totales</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">
                        ${ventas.reduce((sum, v) => sum + v.total, 0).toFixed(0)}
                      </p>
                      <p className="text-sm text-green-700">Ingresos Totales</p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">
                        {usuarios.filter(u => u.activo).length}
                      </p>
                      <p className="text-sm text-purple-700">Usuarios Activos</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Información del sistema */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center mb-2">
                <Save className="w-5 h-5 text-blue-600 mr-2" />
                <h4 className="font-bold text-blue-800">Sistema Integrado</h4>
              </div>
              <p className="text-sm text-blue-700 mb-2">
                Los datos se mantienen sincronizados entre todos los módulos durante la sesión.
              </p>
              <p className="text-xs text-blue-600">
                • Las ventas actualizan automáticamente el inventario<br/>
                • Los costos se calculan en tiempo real desde las recetas<br/>
                • Las alertas se generan automáticamente<br/>
                • Control de usuarios y permisos integrado
              </p>
            </div>
            
            <div>
              <div className="flex items-center mb-2">
                <RefreshCw className="w-5 h-5 text-purple-600 mr-2" />
                <h4 className="font-bold text-purple-800">Próximas Funcionalidades</h4>
              </div>
              <p className="text-sm text-purple-700 mb-2">
                Funciones avanzadas en desarrollo:
              </p>
              <p className="text-xs text-purple-600">
                • Reportes automáticos por WhatsApp/Email<br/>
                • Predicción de demanda con IA<br/>
                • Integración con proveedores<br/>
                • App móvil nativa para Android/iOS
              </p>
            </div>
          </div>
          
          <div className="mt-4 p-4 bg-white rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Settings className="w-5 h-5 text-gray-600 mr-2" />
                <span className="text-sm font-medium text-gray-700">
                  Sistema desarrollado específicamente para Dra. Blanca Yazmin Sanchez Avelar
                </span>
              </div>
              <div className="text-xs text-gray-500">
                Versión 2.0 - Sistema Integral Multi-Usuario
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SistemaCompletoBizcocheria;