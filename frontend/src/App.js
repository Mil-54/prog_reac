import React, { useEffect, useState } from 'react';
import axios from 'axios';
import GenerarPDF from './components/GenerarPDF';

function App() {
  const [productos, setProductos] = useState([]);
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');

  useEffect(() => {
    obtenerProductos();
  }, []);

  const obtenerProductos = async () => {
    const res = await axios.get('http://localhost:5000/api/productos');
    setProductos(res.data);
  };

  const agregarProducto = async () => {
    await axios.post('http://localhost:5000/api/productos', { nombre, precio });
    setNombre('');
    setPrecio('');
    obtenerProductos();
  };

  const eliminarProducto = async (id) => {
    await axios.delete(`http://localhost:5000/api/productos/${id}`);
    obtenerProductos();
  };

  return (
    <div style={{ padding: '40px' }}>
      <h1>CRUD Productos</h1>

      <div style={{ marginBottom: '20px' }}>
        <input
          value={nombre}
          onChange={e => setNombre(e.target.value)}
          placeholder="Nombre"
          style={{ marginRight: '10px', padding: '8px' }}
        />
        <input
          value={precio}
          onChange={e => setPrecio(e.target.value)}
          placeholder="Precio"
          style={{ marginRight: '10px', padding: '8px' }}
        />
        <button onClick={agregarProducto} style={{ padding: '8px 16px' }}>
          Agregar
        </button>
      </div>

      <ul>
        {productos.map(p => (
          <li key={p._id} style={{ marginBottom: '8px' }}>
            {p.nombre} - ${p.precio}
            <button
              onClick={() => eliminarProducto(p._id)}
              style={{ marginLeft: '10px', padding: '4px 10px', cursor: 'pointer' }}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>

      <hr style={{ margin: '20px 0' }} />
      <h2>Reporte de Productos</h2>
      <GenerarPDF productos={productos} />
    </div>
  );
}

export default App;
