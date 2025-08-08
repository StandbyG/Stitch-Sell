const express = require("express");
const router = express.Router();
const {
  registrarVenta,
  obtenerReporteDiario,
  obtenerReporteMensual,
} = require("../controllers/ventas");
const { generarBoleta } = require("../controllers/boleta");

router.post("/", registrarVenta);
router.get("/:id/boleta", generarBoleta);
router.get("/reporte/diario", obtenerReporteDiario); // Nueva ruta
router.get("/reporte/mensual", obtenerReporteMensual); // Nueva ruta

module.exports = router;
