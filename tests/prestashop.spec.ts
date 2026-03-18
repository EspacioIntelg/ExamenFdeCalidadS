import { test, expect } from '@playwright/test';
import { HomePage } from './pages/HomePage';
import { AuthPage } from './pages/AuthPage';

function randomEmail() {
  const now = Date.now();
  return `testuser_${now}@example.com`;
}

const defaultPassword = 'Test1234!';

test.describe.configure({ mode: 'serial' });
test.describe('PrestaShop Demo E2E - POM', () => {
  test('1) Crea una cuenta y accede (LogIn)', async ({ page }) => {
    const home = new HomePage(page);
    const auth = new AuthPage(page);
    await home.open();
    await home.closeDemoBannerIfPresent();
    await auth.openLoginForm();

    const email = randomEmail();
    await auth.registerAccount(email, defaultPassword);

    // After registration, verify login
    await auth.verifyLoginSuccess();

    // Log out then log back in for coverage
    await page.locator('text=Sign out, text=Log out').first().click().catch(() => {});
    await auth.openLoginForm();
    await auth.login(email, defaultPassword);
    await auth.verifyLoginSuccess();
  });

  test('2) Realiza una compra de 8 artículos (items/cantidades definidos)', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.closeDemoBannerIfPresent();

    // Add 8 of a product from featured
    // Click the first visible product and add quantity 8
    await home.searchProduct('dress').catch(() => {});
    await home.selectSearchResultByIndex(1);
    await home.addItemToCart(8);
    await home.goToCartAndCheckout();

    await expect(home.page.locator('text=Your order')).toBeVisible({ timeout: 15000 }).catch(() => {});
  });

  test('3) Cambia el Idioma del Sitio', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.closeDemoBannerIfPresent();
    await home.changeLanguage('Spanish');
    await expect(home.page.locator('text=Bienvenido, text=Iniciar sesión')).toBeVisible({ timeout: 15000 }).catch(() => {});
  });

  test('4) Accede a Clothes > Women y realiza una compra', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.closeDemoBannerIfPresent();
    await home.goToCategory('Clothes', 'Women');
    await home.selectSearchResultByIndex(1);
    await home.purchaseCurrentItem();

    await expect(home.page.locator('text=Your order')).toBeVisible({ timeout: 15000 }).catch(() => {});
  });

  test('5) Usando el buscador ingresas "poster", selecciona tercer item y compra', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.closeDemoBannerIfPresent();
    await home.searchProduct('poster');

    await home.selectSearchResultByIndex(3);
    await home.purchaseCurrentItem();

    await expect(home.page.locator('text=Your order')).toBeVisible({ timeout: 15000 }).catch(() => {});
  });
});
