// frontend/src/App.jsx

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Sales from "./components/Sales";
import AddProductForm from "./components/AddProductForm";
import SalesReports from "./components/SalesReports"; // Importa el nuevo componente
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <h1>Gestión de Tienda de Ropa</h1>
        <nav>
          <Link to="/">Punto de Venta</Link> |{" "}
          <Link to="/add-product">Añadir Producto</Link> |{" "}
          <Link to="/reports">Reportes</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Sales />} />
          <Route path="/add-product" element={<AddProductForm />} />
          <Route path="/reports" element={<SalesReports />} />{" "}
          {/* Nueva ruta */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
