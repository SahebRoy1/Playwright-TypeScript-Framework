import {test, expect} from '@playwright/test';

test('Handle Multi Select DropDown', async ({page}) => 
    {
        await page.goto('https://testautomationpractice.blogspot.com/');

        await page.setViewportSize(

            {
                width: 1920,
                height: 1080
            }
        );
                            /* SELECT MULTIPLE OPTIONs BY VALUE */
   /* Method 1- await page.locator('#colors').selectOption([{value:'red'},{value: 'green'},{value: 'blue'}]);
                await page.waitForTimeout(4000); */
   /* Method 2-  await page.locator('#colors').selectOption(['red', 'green', 'blue']); 
                 await page.waitForTimeout(4000); */   
  //---------------------------------------------------------------------------------------------------------------//                 
                           /* SELECT MULTIPLE OPTIONs BY LABEL */
   /* Method 1-  await page.locator('#colors').selectOption([{label:'Red'},{label: 'Green'},{label: 'Yellow'}]);
                   await page.waitForTimeout(4000); */

  //---------------------------------------------------------------------------------------------------------------// 
                           /* SELECT MULTIPLE OPTION BY INDEX */
   /* Method 1-  await page.locator('#colors').selectOption([{index:3},{index:4},{index:5}]);
        await page.waitForTimeout(4000); */
        
  //---------------------------------------------------------------------------------------------------------------// 

                      /* PRINT NO. OF OPTION PRESENT IN DROPDOWN  */
        /*Method 1- const options = await page.locator('#colors > option').allTextContents();
        console.log('Total no. of options present in dropdown are: ' + options.length);
        expect(options.length).toBe(7);  */

        /*Method 2-    const options = page.locator('#colors > option');
        console.log('Total no. of options present in dropdown are: ' , await options.count());
       await expect(options).toHaveCount(7); */

                      /* CHECK TOTAL NO. OPTIONS PRESENT IN DROPDOWN IN THE FORM OF CLEAN ARRAY. ('allTextContent()' return string of array.)  */
        const optionOne: string[] = (await page.locator('#colors > option').allTextContents()).map(option => option.trim());  //.find(option => option === 'India');
         console.log('Option One is: ' ,optionOne);
        /* assertion is synchronous and doesn't require await because-
          'optionOne' is already a resolved array of strings .
          Here, since optionOne is a plain JavaScript array, the assertion runs synchronously. */
         // toEqual(expect.arrayContaining()) is used to check if the array contains the specified values. It checks for the presence of each value in the array and returns true if all values are found, otherwise it returns false.
          expect(optionOne).toEqual(expect.arrayContaining(['Red', 'Blue', 'Green']));      
                      /* PRINT ALL THE  OPTION PRESENT IN DROPDOWN. */
        for(let i of optionOne)
        {
            console.log(i);
        }
    });
