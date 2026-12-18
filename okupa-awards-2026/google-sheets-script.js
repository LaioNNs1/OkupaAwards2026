/**
 * ============================================================================
 * OKUPA AWARDS 2026 - GOOGLE APPS SCRIPT (RECEPTOR DE VOTOS EN GOOGLE SHEETS)
 * ============================================================================
 * 
 * ¿Cómo configurar este script en 2 minutos?
 * 
 * 1. Crea una nueva Hoja de Cálculo en Google Sheets (ej: "Resultados Okupa Awards 2026").
 * 2. En el menú superior, ve a "Extensiones" > "Apps Script".
 * 3. Borra todo el código que aparezca y pega este archivo completo.
 * 4. Haz clic en "Implementar" (botón azul arriba a la derecha) > "Nueva implementación".
 * 5. Selecciona Tipo: "Aplicación web".
 * 6. En "Quién tiene acceso", selecciona "Cualquier usuario" (Anyone).
 * 7. Haz clic en "Implementar" y copia la URL que te genera (termina en `/exec`).
 * 8. Pega esa URL en tu archivo `data.js` en la propiedad `webhookUrl`:
 *      webhookUrl: "https://script.google.com/macros/s/TU_SCRIPT_ID/exec"
 * ¡Listo! Cada vez que alguien vote, se creará una fila automáticamente en tu planilla.
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  // Esperar hasta 10 segundos para evitar colisiones si votan dos personas a la vez
  lock.tryLock(10000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var rawData = e.postData.contents;
    var data = JSON.parse(rawData);

    // Si la hoja está completamente vacía, creamos los encabezados
    if (sheet.getLastRow() === 0) {
      var headers = ["Marca Temporal", "Votante", "Año Edición"];
      if (data.votes && data.votes.length > 0) {
        data.votes.forEach(function(vote) {
          headers.push(vote.categoryTitle);
        });
      }
      sheet.appendRow(headers);
      
      // Estilizar la fila de encabezados con tono dorado oscuro
      var headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setBackground("#1a1a24");
      headerRange.setFontColor("#d4af37");
      headerRange.setFontWeight("bold");
    }

    // Armar la nueva fila con los datos del votante y sus votos
    var row = [
      new Date(),
      data.voterName || "Anónimo",
      data.editionYear || 2026
    ];

    if (data.votes && data.votes.length > 0) {
      data.votes.forEach(function(vote) {
        // Guardamos el nombre del nominado elegido (y subtítulo si existe)
        var choice = vote.nomineeName;
        if (vote.nomineeSubtitle) {
          choice += " (" + vote.nomineeSubtitle + ")";
        }
        row.push(choice);
      });
    }

    // Insertar la fila al final
    sheet.appendRow(row);

    // Responder con éxito
    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "¡Votos registrados correctamente en la planilla!"
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService.createTextOutput("El webhook de Okupa Awards 2026 está activo y esperando peticiones POST.");
}
