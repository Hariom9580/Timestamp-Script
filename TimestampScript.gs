function onEdit(e) {
  // Get info about the edit
  var sheet = e.source.getActiveSheet();
  var cell = e.range;
  var column = cell.getColumn();
  var row = cell.getRow();
  var value = cell.getValue();
  
  // Check if edit was in Column A
  if (column == 1) {
    // Check if value is "Approved" (not case sensitive)
    if (value.toString().toLowerCase() == "approved") {
      // Get cell in Column B (same row)
      var timestampCell = sheet.getRange(row, 2);
      
      // Add current date and time
      var now = new Date();
      timestampCell.setValue(now);
      
      // Format it nicely
      timestampCell.setNumberFormat("dd/MM/yyyy HH:mm:ss");
    }
  }
}
