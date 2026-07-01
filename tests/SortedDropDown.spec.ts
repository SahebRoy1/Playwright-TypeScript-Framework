import {test,expect} from '@playwright/test';

test('verify Sorted DropDown', async ({page}) => 
{
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.setViewportSize({
            width: 1920,
            height: 1080
        });
    const options =  page.locator('#colors > option'); 
    console.log('No. of options present in dropdown are: ' , await options.count()); 
    const optiontext:string[]= (await options.allTextContents()).map(option => option.trim());

    const originalOption = [...optiontext]; // Create a copy of the original array
     console.log('Original Option is: ' ,originalOption);
    const sortedOption = [...optiontext].sort(); // Create a copy of the original array and sort it
    console.log('Sorted Option is: ' ,sortedOption); 

    // Compare the original array with the sorted array to verify ordering.
    // JSON.stringify() is used because direct array equality (originalOption === sortedOption)
    // would only compare object references, not the contents of the arrays.
    //const isSorted = JSON.stringify(originalOption) === JSON.stringify(sortedOption);
    expect(originalOption).toEqual(sortedOption);
    // Log true/false so we can see the result in the test output.
    //console.log('Is the dropdown sorted? ' + isSorted);

    // Assert that the dropdown options were already in sorted order.
    // If isSorted is false, the test will fail here.
   // expect(isSorted).toBeTruthy();
});