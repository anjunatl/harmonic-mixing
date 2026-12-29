import { test, expect, Page } from '@playwright/test';

const chooseKey = async (page: Page, key: string) => {
  const keyNumber = key.slice(0, -1);
  const keyLetter = key.slice(-1);

  await page.locator(`button[camelotletter="${keyLetter}"]`).click();
  await page.locator(`button[camelotnumber="${keyNumber}"]`).click();
};

test.describe('CamelotOutput Visual Tests', () => {
  test('should show key 1A by default', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the app to load
    await page.waitForSelector('.HarmonicMixer');
    
    // 1A is selected on load, so the output renders without any clicks
    const header = page.locator('.CamelotOutput th').first();
    await expect(header).toContainText('1A');
    
    // Take a screenshot of the default state
    await expect(page).toHaveScreenshot('camelot-output-default.png', { fullPage: true });
  });

  test('should render table with segment colors for key 12A', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the app to load
    await page.waitForSelector('.HarmonicMixer');
    
    await chooseKey(page, '12A');
    
    // Wait for the output table to render
    const table = page.locator('.CamelotOutput table');
    await expect(table).toBeVisible();
    
    // Verify segment classes are applied to cells
    const segmentCells = page.locator('td[class*="segment-"]');
    await expect(segmentCells).not.toHaveCount(0);
    
    // Take a full page screenshot
    await expect(page).toHaveScreenshot('camelot-output-key-12a.png', { fullPage: true });
  });

  test('should render table with segment colors for key 1A', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the app to load
    await page.waitForSelector('.HarmonicMixer');
    
    await chooseKey(page, '1A');
    
    // Wait for the output table to render
    const table = page.locator('.CamelotOutput table');
    await expect(table).toBeVisible();
    
    // Take a screenshot
    await expect(page).toHaveScreenshot('camelot-output-key-1a.png', { fullPage: true });
  });

  test('should render table with segment colors for key 6B', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the app to load
    await page.waitForSelector('.HarmonicMixer');
    
    await chooseKey(page, '6B');
    
    // Wait for the output table to render
    const table = page.locator('.CamelotOutput table');
    await expect(table).toBeVisible();
    
    // Take a screenshot
    await expect(page).toHaveScreenshot('camelot-output-key-6b.png', { fullPage: true });
  });

  test('all result rows should have colored segment cells', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the app to load
    await page.waitForSelector('.HarmonicMixer');

    await chooseKey(page, '5A');
    
    // Wait for results
    await page.waitForSelector('tr.result');
    
    // Get all result rows
    const resultRows = page.locator('tr.result');
    const count = await resultRows.count();
    expect(count).toBeGreaterThan(0);
    
    // Verify each result row has cells with segment classes
    for (let i = 0; i < count; i++) {
      const row = resultRows.nth(i);
      const segmentedCells = row.locator('[class*="segment-"]');
      const cellCount = await segmentedCells.count();
      expect(cellCount).toBeGreaterThan(0);
    }
    
    // Take a full screenshot showing all result rows
    await expect(page).toHaveScreenshot('camelot-output-all-results.png', { fullPage: true });
  });

  test('should maintain color consistency across different keys', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the app to load
    await page.waitForSelector('.HarmonicMixer');
    
    await chooseKey(page, '2B');
    await page.waitForSelector('tr.result');
    
    // Get color of a segment cell
    const firstCell = page.locator('td.mix-type[class*="segment-"]').first();
    const firstCellClasses = await firstCell.getAttribute('class');
    
    // Take a screenshot
    await expect(page).toHaveScreenshot('camelot-output-key-2b.png', { fullPage: true });
    
    // Verify the cell has a valid segment class
    expect(firstCellClasses).toMatch(/segment-\d+[AB]/);
  });
});
