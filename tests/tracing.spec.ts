import {test, expect} from '@playwright/test';

test('Custom tracing example', async ({context,page}) => {

  // Start tracing before performing any action
     await context.tracing.start({ screenshots: true, snapshots: true });
     await page.goto('https://bstackdemo.com/');
     await page.click("button:has-text('Search')");
     await page.click("#signin");

     // Stop tracing and save the trace file
     await context.tracing.stop({ path: 'Customtrace.zip' });

});