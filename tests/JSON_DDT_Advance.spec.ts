import fs from 'fs';
import {test,expect} from '@playwright/test';
test('JSON DDT Advance Test @jsonddt1',()=>{
  //fs.renameSync('LoginDataRenamed.json','LoginData.json'); 
  const testData = fs.readFileSync('LoginData1.json','utf-8');
    console.log(testData); 

    /*fs.writeFileSync('LoginDataCopy.json',testData);
    const testDataObj = JSON.parse(testData); // to convert JSON string to JavaScript object
    console.log(testDataObj); */
    fs.writeFileSync('LoginData1.json','[{"email":"roytester@gmail.com","password":"Roy1234","Valid":true},{"email":"user@example.com","password":"password123","Valid":true},{"email":"Baibhav@yahoo.com","password":"baibhav123","Valid":true}]');

   // fs.appendFileSync('LoginData1.json','{"email": "newuser@example.com", "password": "newpassword123", "Valid": true}]');
    /*if(fs.existsSync('LoginDataRenamed.json')){
        const testData = fs.readFileSync('LoginData1.json','utf-8');
        //const testDataObj = JSON.parse(testData);
        console.log(testData);
    }*/
    expect(fs.existsSync('LoginData1.json')).toBeTruthy();
    fs.writeFileSync('LoginDataCopy.json',testData);
    //fs.unlinkSync('LoginDataCopy.json');
    // create folders without unintended spaces to match subsequent reads
   // fs.mkdirSync('TestFolder/2026/June',{recursive:true}); // to create multiple folders
   //fs.rmdirSync('TestFolder/ 2026'); // to remove folder
   // fs.rmSync('TestFolder',{recursive:true,force:true}); // to remove folder with all its content
  // only read directory if it exists to avoid ENOENT
  const dirPath =  fs.readdirSync('TestFolder');
      console.log(dirPath);

  
  const fileStats = fs.statSync('LoginData1.json');  // to get file details like size, creation date, etc.
  console.log(`File Size: ${fileStats.size} bytes`); // to get file size in bytes
  console.log(`Created At: ${fileStats.birthtime}`);
  console.log(`Is File: ${fileStats.isFile()}`);
  console.log(`Is Directory: ${fileStats.isDirectory()}`);
  console.log(`last Modified: ${fileStats.mtime}`);
  // to rename file
 //  fs.renameSync('LoginDataRenamed.json','LoginData2.json');
});
