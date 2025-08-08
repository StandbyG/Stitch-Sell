// frontend/src/components/AddProductForm.jsx

import { useState } from "react";
import axios from "axios";

function AddProductForm() {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Validación simple para evitar enviar valores vacíos o no numéricos
      if (!nombre || !precio || !stock) {
        alert("Todos los campos son obligatorios.");
        return;
      }

      await axios.post("/api/productos", {
        nombre, // Asegúrate de que los valores sean números antes de enviarlos
        precio: parseFloat(precio),
        stock: parseInt(stock),
      });
      alert("Producto agregado correctamente!");
      setNombre("");
      setPrecio("");
      setStock("");
    } catch (error) {
      console.error("Error al agregar el producto:", error); // Muestra el mensaje de error si está disponible
      const errorMessage =
        error.response?.data?.error || "Error al agregar el producto.";
      alert(errorMessage);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Agregar Nuevo Producto</h2>{" "}
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />{" "}
      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
      />{" "}
      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />
      <button type="submit">Agregar</button>{" "}
    </form>
  );
}

export default AddProductForm;
