// frontend/src/components/SalesReports.jsx
import { useState, useEffect } from "react";
import axios from "axios";
import "./SalesReports.css";

function SalesReports() {
  const today = new Date().toISOString().split("T")[0];
  const [dailyDate, setDailyDate] = useState(today);
  const [dailyReport, setDailyReport] = useState(null);
  const [monthlyDate, setMonthlyDate] = useState(
    `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(
      2,
      "0"
    )}`
  );
  const [monthlyReport, setMonthlyReport] = useState(null);

  useEffect(() => {
    const fetchDailyReport = async () => {
      try {
        const response = await axios.get(
          `/api/ventas/reporte/diario?fecha=${dailyDate}`
        );
        setDailyReport(response.data);
      } catch (error) {
        console.error("Error fetching daily report:", error);
        setDailyReport([]);
      }
    };
    fetchDailyReport();
  }, [dailyDate]);

  useEffect(() => {
    const fetchMonthlyReport = async () => {
      try {
        const [year, month] = monthlyDate.split("-");
        const response = await axios.get(
          `/api/ventas/reporte/mensual?anio=${year}&mes=${month}`
        );
        setMonthlyReport(response.data);
      } catch (error) {
        console.error("Error fetching monthly report:", error);
        setMonthlyReport([]);
      }
    };
    fetchMonthlyReport();
  }, [monthlyDate]);

  const calculateTotal = (report) => {
    // Corregido: Asegura que el reporte sea un array antes de usar reduce.
    if (!report || !Array.isArray(report)) return 0;
    return report
      .reduce((total, venta) => total + parseFloat(venta.total), 0)
      .toFixed(2);
  };
  const renderSalesReport = (report) => {
    if (!report) {
      return <p>Cargando reporte...</p>;
    }

    if (report.length === 0) {
      return <p>No hay ventas para el periodo seleccionado.</p>;
    }

    const totalVentas = calculateTotal(report);

    // Corregido: Manejamos el caso en que DetalleVentas sea nulo
    const totalProductosVendidos = report.reduce(
      (sum, venta) =>
        sum +
        (Array.isArray(venta.DetalleVentas)
          ? venta.DetalleVentas.reduce((acc, det) => acc + det.cantidad, 0)
          : 0),
      0
    );

    return (
      <>
        <div className="report-summary">
          <div className="summary-card">
            <h3>Total de Ventas</h3>
            <p className="summary-value">S/. {totalVentas}</p>
          </div>
          <div className="summary-card">
            <h3># Transacciones</h3>
            <p className="summary-value">{report.length}</p>
          </div>
          <div className="summary-card">
            <h3>Productos Vendidos</h3>
            <p className="summary-value">{totalProductosVendidos}</p>
          </div>
        </div>

        <div className="report-details">
          <h3>Detalles por Transacción</h3>
          <table>
            <thead>
              <tr>
                <th>ID Venta</th>
                <th>Fecha</th>
                <th>Total</th>
                <th>Productos</th>
              </tr>
            </thead>
            <tbody>
              {report.map((venta) => (
                <tr key={venta.id}>
                  <td>{venta.id}</td>
                  <td>{new Date(venta.fecha).toLocaleString()}</td>
                  <td>S/. {parseFloat(venta.total).toFixed(2)}</td>
                  <td>
                    <ul>
                      {/* Corregido: Manejamos el caso en que DetalleVentas sea nulo */}
                      {Array.isArray(venta.DetalleVentas) &&
                        venta.DetalleVentas.map((detalle) => (
                          <li key={detalle.productoId}>
                            {detalle.Producto.nombre} ({detalle.cantidad} unid.)
                          </li>
                        ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  };

  return (
    <div className="reports-container">
      <div className="report-card">
        <div className="report-header">
          <h2>Reporte Diario</h2>
          <input
            type="date"
            value={dailyDate}
            onChange={(e) => setDailyDate(e.target.value)}
          />
        </div>
        {renderSalesReport(dailyReport)}
      </div>

      <div className="report-card">
        <div className="report-header">
          <h2>Reporte Mensual</h2>
          <input
            type="month"
            value={monthlyDate}
            onChange={(e) => setMonthlyDate(e.target.value)}
          />
        </div>
        {renderSalesReport(monthlyReport)}
      </div>
    </div>
  );
}

export default SalesReports;
