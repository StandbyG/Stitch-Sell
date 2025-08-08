const PDFDocument = require("pdfkit");
const db = require("../models");

const generarBoleta = async (req, res) => {
  const { id } = req.params;

  try {
    const venta = await db.Venta.findByPk(id, {
      include: [
        {
          model: db.DetalleVenta,
          include: [
            {
              model: db.Producto, // <-- Esta línea es crucial para incluir los datos del producto
            },
          ],
        },
      ],
    });

    if (!venta) {
      return res.status(404).json({ error: "Venta no encontrada" });
    }

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=boleta-${venta.id}.pdf`
    );

    const doc = new PDFDocument({ size: "A5", margin: 30 });
    doc.pipe(res);

    // ... (Tu código para el encabezado y la información del cliente) ...
    const top = 30;
    const right = 270;
    const startX = 30;

    doc
      .font("Helvetica-Bold")
      .fontSize(10)
      .text("RUC: 10452345678", right, top, { align: "left" });
    doc.text("BOLETA DE VENTA", right, top + 15, { align: "left" });
    doc.text(`N° 001 - 000000${venta.id}`, right, top + 30, { align: "left" });

    doc
      .fontSize(10)
      .font("Helvetica-Bold")
      .text('TIENDA DE ROPA "EL PATRON"', startX, top, { align: "left" });
    doc
      .font("Helvetica")
      .fontSize(8)
      .text("Dirección: Av. Perú 1234, Lima", startX, top + 15, {
        align: "left",
      });
    doc.text("Teléfono: 999 888 777", startX, top + 25, { align: "left" });
    doc.text("Email: contacto@elpatron.com", startX, top + 35, {
      align: "left",
    });

    doc
      .strokeColor("#aaaaaa")
      .lineWidth(1)
      .moveTo(startX, top + 55)
      .lineTo(470, top + 55)
      .stroke();

    const clientInfoTop = top + 65;
    doc
      .font("Helvetica-Bold")
      .fontSize(10)
      .text("Cliente: ", startX, clientInfoTop, { continued: true })
      .font("Helvetica")
      .text("Público en general");
    doc
      .font("Helvetica-Bold")
      .text("Fecha de Emisión: ", startX, clientInfoTop + 15, {
        continued: true,
      })
      .font("Helvetica")
      .text(venta.fecha.toLocaleDateString());
    doc
      .font("Helvetica-Bold")
      .text("DNI: ", startX + 220, clientInfoTop + 15, { continued: true })
      .font("Helvetica")
      .text("-");

    const tableTop = clientInfoTop + 40;
    const columnStartX = [
      startX,
      startX + 130,
      startX + 130 + 60,
      startX + 130 + 60 + 80,
    ];

    doc
      .strokeColor("#aaaaaa")
      .lineWidth(1)
      .moveTo(startX, tableTop)
      .lineTo(470, tableTop)
      .stroke();
    doc.font("Helvetica-Bold").fontSize(8);
    doc.text("PRODUCTO", columnStartX[0], tableTop + 5);
    doc.text("CANT", columnStartX[1], tableTop + 5);
    doc.text("P.UNIT", columnStartX[2], tableTop + 5);
    doc.text("IMPORTE", columnStartX[3], tableTop + 5);
    doc
      .strokeColor("#aaaaaa")
      .lineWidth(1)
      .moveTo(startX, tableTop + 20)
      .lineTo(470, tableTop + 20)
      .stroke();

    let currentY = tableTop + 25;
    doc.font("Helvetica").fontSize(8);
    if (Array.isArray(venta.DetalleVentas)) {
      venta.DetalleVentas.forEach((detalle) => {
        // Asegurarse de que el objeto Producto existe antes de acceder a sus propiedades
        const nombreProducto = detalle.Producto
          ? detalle.Producto.nombre
          : "Producto no encontrado";
        const subtotal = (detalle.cantidad * detalle.precio_unitario).toFixed(
          2
        );

        doc.text(nombreProducto, columnStartX[0], currentY);
        doc.text(detalle.cantidad.toString(), columnStartX[1], currentY);
        doc.text(detalle.precio_unitario.toString(), columnStartX[2], currentY);
        doc.text(subtotal, columnStartX[3], currentY);
        currentY += 15;
      });
    }

    doc
      .strokeColor("#aaaaaa")
      .lineWidth(1)
      .moveTo(startX, currentY)
      .lineTo(470, currentY)
      .stroke();

    const totalsTop = currentY + 10;
    doc.font("Helvetica-Bold").fontSize(10);
    doc.text("TOTAL:", 300, totalsTop, { align: "right" });
    doc.text(`S/. ${venta.total}`, 380, totalsTop, { align: "right" });

    doc.end();
  } catch (error) {
    console.error("Error al generar la boleta:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

module.exports = { generarBoleta };
