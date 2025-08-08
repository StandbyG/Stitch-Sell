// frontend/src/components/ProductList.jsx
import { useState, useEffect } from "react";
import axios from "axios";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("/api/productos");

        // Verifica si la respuesta es un array antes de actualizar el estado
        if (Array.isArray(response.data)) {
          setProducts(response.data);
        } else {
          console.error(
            "La respuesta de la API no es un array:",
            response.data
          );
          setProducts([]); // Asegura que el estado sea un array vacío
        }
      } catch (error) {
        console.error("Error al obtener los productos:", error);
        setProducts([]); // En caso de error, el estado sigue siendo un array
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      <h2>Lista de Productos</h2>

      {/* Verifica si `products` es un array antes de usar .map() */}
      {Array.isArray(products) && products.length > 0 ? (
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              {product.nombre} - ${product.precio} (Stock: {product.stock})
            </li>
          ))}
        </ul>
      ) : (
        <p>No hay productos disponibles.</p>
      )}
    </div>
  );
}

export default ProductList;
