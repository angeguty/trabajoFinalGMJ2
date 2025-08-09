import React from "react";
import "../Productos.css";

function Productos() {
  const listaProductos = [
    { id: 1, nombre: "Peluche de Gatito", precio: "$35.000" },
    { id: 2, nombre: "Taza Kawaii", precio: "$20.000" },
    { id: 3, nombre: "Cuaderno Cute", precio: "$15.000" },
  ];

  return (
    <div className="productos-container">
      <h2>🛍️ Nuestros Productos 🛍️</h2>
      <div className="productos-grid">
        {listaProductos.map((p) => (
          <div key={p.id} className="producto-card">
            <h3>{p.nombre}</h3>
            <p>{p.precio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Productos;
