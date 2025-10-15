function calcularCostos() {
    // 1. Obtener los valores de entrada y convertirlos a números
    const cantidad = parseFloat(document.getElementById('cantidad').value) || 0;
    const precioUnitario = parseFloat(document.getElementById('precioUnitario').value) || 0;
    const fletesInternos = parseFloat(document.getElementById('fletesInternos').value) || 0;
    const gastosLogisticos = parseFloat(document.getElementById('gastosLogisticos').value) || 0;
    const gastosEmbarque = parseFloat(document.getElementById('gastosEmbarque').value) || 0;
    const fleteInternacional = parseFloat(document.getElementById('fleteInternacional').value) || 0;
    const arancelPorcentaje = parseFloat(document.getElementById('arancel').value) / 100 || 0; // Convertir % a decimal
    const ivaPorcentaje = parseFloat(document.getElementById('iva').value) / 100 || 0; // Convertir % a decimal
    const costoAgenciamientoAduaneroPorcentaje = parseFloat(document.getElementById('costoAgenciamientoAduanero').value) / 100 || 0; // Convertir % a decimal
    const bodegajePuerto = parseFloat(document.getElementById('bodegajePuerto').value) || 0;
    const transporteInterno = parseFloat(document.getElementById('transporteInterno').value) || 0;
    const gastosAdministrativosPorcentaje = parseFloat(document.getElementById('gastosAdministrativos').value) / 100 || 0; // Convertir % a decimal

    // 2. CÁLCULO DE COSTOS INTERNACIONALES
    const valorFOB = cantidad * precioUnitario;
    const gastosLogisticosTotal = fletesInternos + gastosLogisticos + gastosEmbarque;
    const seguroInternacional = 0.003 * valorFOB; // 0,3% de Valor FOB
    const valorCIF = fleteInternacional + seguroInternacional + valorFOB;

    // 3. CÁLCULO DE TRIBUTOS ADUANEROS
    const arancelMonto = valorCIF * arancelPorcentaje;
    const ivaMonto = (arancelMonto + valorCIF) * ivaPorcentaje;
    const totalTributosAduaneros = arancelMonto + ivaMonto;

    // 4. CÁLCULO DE COSTOS NACIONALES
    const agenciamientoAduaneroMonto = costoAgenciamientoAduaneroPorcentaje * valorCIF; 
    const totalCostosNacionales = agenciamientoAduaneroMonto + bodegajePuerto + transporteInterno;

    // 5. GASTOS ADMINISTRATIVOS
    const gastosAdministrativosMonto = gastosAdministrativosPorcentaje * valorCIF; 

    // 6. COSTO TOTAL DE LA IMPORTACIÓN
    const costoTotalImportacion = valorCIF + totalTributosAduaneros + totalCostosNacionales + gastosAdministrativosMonto + gastosLogisticosTotal;

    // 7. COSTO UNITARIO FINAL
    const costoUnitarioFinal = (cantidad > 0) ? costoTotalImportacion / cantidad : 0;

    // 8. Mostrar los resultados en la página
    document.getElementById('valorFOB').textContent = valorFOB.toFixed(2);
    document.getElementById('valorCIF').textContent = valorCIF.toFixed(2);
    document.getElementById('totalTributosAduaneros').textContent = totalTributosAduaneros.toFixed(2);
    document.getElementById('costoTotalImportacion').textContent = costoTotalImportacion.toFixed(2);
    document.getElementById('costoUnitarioFinal').textContent = costoUnitarioFinal.toFixed(2);
}