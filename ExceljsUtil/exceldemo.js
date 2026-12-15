const ExcelJs = require ('exceljs');

async function excelTest()
{
  let output = {row:-1,column:-1};
const workBook = new ExcelJs.Workbook();
await workBook.xlsx.readFile("C:/Users/Smiti/Downloads/ExcelFile.xlsx");
const worksheet = workBook.getWorksheet('Sheet1')

worksheet.eachRow((row,rowNumber) =>
{
  row.eachCell((cell,colNumber) =>
{
    if(cell.value === "Banana")
    { 
    //console.log(cell.value);
    output.row = rowNumber;
    output.column = colNumber;
    }
}

)
}) 
const cell = worksheet.getCell(output.row , output.column);
cell.value = "Republic";
await workBook.xlsx.writeFile("C:/Users/Smiti/Downloads/ExcelFile.xlsx");

}

excelTest();
