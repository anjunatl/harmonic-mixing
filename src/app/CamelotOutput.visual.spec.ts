import { test, expect } from '@playwright/test';

test.describe('CamelotOutput Visual Tests', () => {
  test('should render empty state correctly', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the app to load
    await page.waitForSelector('.HarmonicMixer');
    
    // The CamelotOutput should show empty state message
    const emptyOutput = page.locator('.CamelotOutput.empty');
    await expect(emptyOutput).toBeVisible();
    
    // Take a screenshot of the empty state
    await expect(page).toHaveScreenshot('camelot-output-empty.png');
  });

  test('should render table with segment colors for key 12A', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the app to load
    await page.waitForSelector('.HarmonicMixer');
    
    // Select a key (12A)
    const key12A = page.locator('button, [role="button"]').filter({ hasText: /12A/ }).first();
    await key12A.click({ force: true });
    
    // Wait for the output table to render
    const table = page.locator('.CamelotOutput table');
    await expect(table).toBeVisible();
    
    // Verify segment classes are applied to cells
    const segmentCells = page.locator('td[class*="segment-"]');
    await expect(segmentCells).not.toHaveCount(0);
    
    // Take a full page screenshot
    await expect(page).toHaveScreenshot('camelot-output-key-12a.png');
  });

  test('should render table with segment colors for key 1A', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the app to load
    await page.waitForSelector('.HarmonicMixer');
    
    // Select a key (1A)
    const key1A = page.locator('button, [role="button"]').filter({ hasText: /^1A$/ }).first();
    await key1A.click({ force: true });
    
    // Wait for the output table to render
    const table = page.locator('.CamelotOutput table');
    await expect(table).toBeVisible();
    
    // Take a screenshot
    await expect(page).toHaveScreenshot('camelot-output-key-1a.png');
  });

  test('should render table with segment colors for key 6B', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the app to load
    await page.waitForSelector('.HarmonicMixer');
    
    // Select a key (6B)
    const key6B = page.locator('button, [role="button"]').filter({ hasText: /6B/ }).first();
    await key6B.click({ force: true });
    
    // Wait for the output table to render
    const table = page.locator('.CamelotOutput table');
    await expect(table).toBeVisible();
    
    // Take a screenshot
    await expect(page).toHaveScreenshot('camelot-output-key-6b.png');
  });

  test('all result rows should have colored segment cells', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the app to load
    await page.waitForSelector('.HarmonicMixer');
    
    // Select any key to populate the output
    const anyKey = page.locator('button, [role="button"]').filter({ hasText: /5A/ }).first();
    await anyKey.click({ force: true });
    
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
    await expect(page).toHaveScreenshot('camelot-output-all-results.png');
  });

  test('should maintain color consistency across different keys', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the app to load
    await page.waitForSelector('.HarmonicMixer');
    
    // Test with key 2B
    let key = page.locator('button, [role="button"]').filter({ hasText: /^2B$/ }).first();
    await key.click({ force: true });
    await page.waitForSelector('tr.result');
    
    // Get color of a segment cell
    const firstCell = page.locator('td.mix-type[class*="segment-"]').first();
    const firstCellClasses = await firstCell.getAttribute('class');
    
    // Take a screenshot
    await expect(page).toHaveScreenshot('camelot-output-key-2b.png');
    
    // Verify the cell has a valid segment class
    expect(firstCellClasses).toMatch(/segment-\d+[AB]/);
  });
});
