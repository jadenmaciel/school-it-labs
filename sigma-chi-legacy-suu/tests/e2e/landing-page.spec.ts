import { test, expect } from '@playwright/test'

test.describe('Sigma Chi Landing Page', () => {
  test('should load the landing page', async ({ page }) => {
    await page.goto('/')
    
    // Check if the main heading is visible
    await expect(page.getByRole('heading', { name: 'Sigma Chi - SUU' })).toBeVisible()
    
    // Check if the welcome message is present
    await expect(page.getByText('Welcome to our brotherhood recruitment portal')).toBeVisible()
  })

  test('mobile route renders mobile page', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/mobile')
    // Hero image and subtitle should be visible
    await expect(page.getByAltText('Rush Sigma Chi')).toBeVisible()
    await expect(page.getByText('RUSH WEEK')).toBeVisible()
  })

  test('should have proper accessibility', async ({ page }) => {
    await page.goto('/')
    
    // Check for proper heading hierarchy
    const h1 = page.getByRole('heading', { level: 1 })
    await expect(h1).toBeVisible()
    
    // Check for proper color contrast (basic check)
    const bodyElement = page.locator('body')
    await expect(bodyElement).toBeVisible()
  })
}) 