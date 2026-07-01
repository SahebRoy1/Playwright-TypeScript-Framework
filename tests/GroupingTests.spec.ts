import {test, expect} from "@playwright/test";

test.describe("Grouping tests", () => {
    test("Test 1", async () => {
        console.log("This is Test 1");
        expect(1 + 1).toBe(2);
    });

    test("Test 2", async () => {
        console.log("This is Test 2");
        expect(2 * 2).toBe(4);
    });     
});

test.describe.serial("Grouping tests2", () => {
    test("Test 3", async () => {
        console.log("This is Test 3");
        expect(3 + 3).toBe(6);
    });

    test("Test 4", async () => {
        console.log("This is Test 4");
        expect(4 * 4).toBe(16);
    });     
});