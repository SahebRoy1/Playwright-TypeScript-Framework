import fs from 'fs';
import { parse } from 'csv-parse/sync';

/*export type Logindata1 = {
    username: string;
   password: string;
   status: "valid" | "invalid";

} */
interface LoginData {
   username: string;
   password: string;
   status: "valid" | "invalid";
}

export function readcsv(filePath: string)
{
   const readableFile= fs.readFileSync(filePath,'utf-8');

   const records: LoginData[] = parse (readableFile, {
   columns : true,
   trim: true,
   skip_empty_lines: true 
   })

   return records;
}