import {test, expect} from '@playwright/test';

test('Handle Single Select DropDown', async ({page}) => 
    {
        await page.goto('https://testautomationpractice.blogspot.com/');

        await page.setViewportSize(

            {
                width: 1920,
                height: 1080
            }
        );
                     /* SELECTING OPTION BY VALUE */
   /* Method 1- await page.locator('#country').selectOption({value:'india'});  */ 
   /* Method 2- await page.locator('#country').selectOption('india'); */
                    
                        /* SELECTING OPTION BY LABEL */
   /* Method 1- await page.locator('#country').selectOption({label:'India'}); */

                       /* SELECTING OPTION BY INDEX */
   /* Method 1- await page.locator('#country').selectOption({index:9});
        await page.waitForTimeout(4000);   */

                      /* PRINT NO. OF OPTION PRESENT IN DROPDOWN  */
        /*Method 1- const options = await page.locator('#country > option').allTextContents();
        console.log('Total no. of options present in dropdown are: ' + options.length);
        await expect(options.length).toBe(10); */

        /*Method 2-  */ const options = page.locator('#country > option');
        console.log('Total no. of options present in dropdown are: ' , await options.count());
       await expect(options).toHaveCount(10); 

                      /* CHECK THE OPTION PRESENT IN DROPDOWN. ('allTextContent()' return string of array.) */
        const optionOne: string[] = (await page.locator('#country > option').allTextContents()).map(option => option.trim());  //.find(option => option === 'India');
         console.log('Option One is: ' ,optionOne);
        /* assertion is synchronous and doesn't require await because-
          'optionOne' is already a resolved array of strings .
          Here, since optionOne is a plain JavaScript array, the assertion runs synchronously. */
         expect(optionOne).toContain('India');
                      /* PRINT ALL THE  OPTION PRESENT IN DROPDOWN.*/
        for(let i of optionOne)
        {
            console.log(i);
        }
    });
