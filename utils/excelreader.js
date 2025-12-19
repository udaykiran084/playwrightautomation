const xlsx = require('xlsx');
const path = require('path');

function readExcel(sheetName) {
  const filePath = path.join(__dirname, '../testdata/testing.xlsx');
  const workbook = xlsx.readFile(filePath);
  const sheet = workbook.Sheets[sheetName];

  return xlsx.utils.sheet_to_json(sheet);
}

module.exports = { readExcel };