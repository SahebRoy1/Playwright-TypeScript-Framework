import * as XLSX from "xlsx";
import path from "path";

interface LoginData 
{
   username: string;
   password: string;
   status: "valid" | "invalid";
}
export function readxlsx (filepath: string,sheetNumber: number)
{
   //const fullpath = path.resolve(filepath);
   const workbook = XLSX.readFile(filepath);
   const sheetname =  workbook.SheetNames[sheetNumber];
    const worksheet = workbook.Sheets[sheetname];
    const records = XLSX.utils.sheet_to_json<LoginData>(worksheet,{defval:""});
    return records;

};