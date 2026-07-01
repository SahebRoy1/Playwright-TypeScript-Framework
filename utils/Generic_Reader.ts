import fs from 'fs';
import * as XLSX from 'xlsx';
import {parse} from 'csv-parse/sync';

export type Logindata =
{
   username: string;
   password: string;
   status: "valid" | "invalid";
}

export function filetype(filename: string, filepath: string, sheetNumber: number): Logindata[]
{
   switch (filename.toLowerCase()) {
      
      case "csv":
         console.log(filename);
         console.log(filepath);
         console.log("CSV READING...............");
         const file = fs.readFileSync(filepath, 'utf-8');
         return parse(file, {
            columns: true,
            skip_empty_lines: true,
            trim: true
         }) as Logindata[];

      case "excel":
      case "xlsx":
         console.log(filename);
         console.log(filepath);
         console.log("EXCEL READING...............");
         const workbook = XLSX.readFile(filepath);
         const sheetName = workbook.SheetNames[sheetNumber] || workbook.SheetNames[0];
         const worksheet = workbook.Sheets[sheetName];
         return XLSX.utils.sheet_to_json<Logindata>(worksheet, { defval: "" });

      default:
         console.warn(`Unsupported file type: ${filename}`);
         return [];
   }
}