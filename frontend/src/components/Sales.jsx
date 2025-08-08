import { useState, useEffect } from "react";
import axios from "axios";

function Sales() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  // Obtener los productos del backend al cargar el componente
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("/api/productos");
        if (Array.isArray(response.data)) {
          setProducts(response.data);
        }
      } catch (error) {
        console.error("Error al obtener los productos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Función para añadir un producto al carrito
  const addToCart = (productToAdd) => {
    // Busca si el producto ya está en el carrito
    const itemInCart = cart.find((item) => item.id === productToAdd.id);

    // Si el producto existe, aumenta la cantidad
    if (itemInCart) {
      setCart(
        cart.map((item) =>
          item.id === productToAdd.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      );
    } else {
      // Si el producto no existe, lo añade al carrito con cantidad 1
      setCart([...cart, { ...productToAdd, cantidad: 1 }]);
    }
  };

  // Función para registrar la venta
  const handleSale = async () => {
    if (cart.length === 0) {
      alert("El carrito está vacío. Añade productos para vender.");
      return;
    }

    try {
      const response = await axios.post("/api/ventas", {
        productos: cart.map((item) => ({
          id: item.id,
          cantidad: item.cantidad,
          precio: item.precio,
        })),
      });

      const ventaId = response.data.ventaId;
      if (
        window.confirm(
          `Venta registrada con éxito. ¿Deseas descargar la boleta #${ventaId}?`
        )
      ) {
        window.open(`/api/ventas/${ventaId}/boleta`, "_blank");
      }
      setCart([]);
    } catch (error) {
      console.error("Error al registrar la venta:", error);
      alert("Error al registrar la venta.");
    }
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.precio * item.cantidad, 0);
  };

  if (loading) {
    return <div>Cargando productos...</div>;
  }

  return (
    <div style={{ display: "flex", gap: "2rem" }}>
      {/* Sección de Productos Disponibles */}
      <div style={{ flex: 1 }}>
        <h2>Productos Disponibles</h2>
        <ul>
          {products.length > 0 ? (
            products.map((product) => (
              <li key={product.id}>
                {product.nombre} - ${product.precio} (Stock: {product.stock})
                <button
                  onClick={() => addToCart(product)}
                  style={{ marginLeft: "10px" }}
                >
                  Añadir
                </button>
              </li>
            ))
          ) : (
            <p>
              No hay productos disponibles. Añade uno desde la página "Añadir
              Producto".
            </p>
          )}
        </ul>
      </div>

      {/* Sección del Carrito de Compras */}
      <div style={{ flex: 1 }}>
        <h2>Carrito de Compras</h2>
        {cart.length > 0 ? (
          <>
            <ul>
              {cart.map((item) => (
                <li key={item.id}>
                  {item.nombre} x {item.cantidad} - Total: $
                  {item.precio * item.cantidad}
                </li>
              ))}
            </ul>
            <p>Total a Pagar: ${calculateTotal().toFixed(2)}</p>
            <button onClick={handleSale}>Finalizar Venta</button>
          </>
        ) : (
          <p>El carrito está vacío.</p>
        )}
      </div>
    </div>
  );
}

export default Sales;
