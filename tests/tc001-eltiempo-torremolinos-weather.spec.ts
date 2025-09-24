import { test, expect } from '@playwright/test';

/**
 * TC001: Consulta del tiempo en Torremolinos desde eltiempo.es
 * 
 * Flujo de navegación:
 * 1. Navegar a https://www.eltiempo.es/
 * 2. Aceptar cookies si es necesario
 * 3. Seleccionar Andalucía
 * 4. Seleccionar la provincia de Málaga  
 * 5. Seleccionar la ciudad de Torremolinos
 * 6. Extraer la temperatura actual y la sensación térmica
 * 
 * CRÍTICO: Este test extrae datos REALES del DOM, no valores hardcodeados
 */

test.describe('TC001: Consulta del tiempo Torremolinos - eltiempo.es', () => {
  
  test('tc001-extraer-temperatura-torremolinos', async ({ page }) => {
    
    await test.step('1. Navegar a eltiempo.es', async () => {
      await page.goto('https://www.eltiempo.es/');
      await expect(page).toHaveTitle(/ElTiempo/i);
    });

    await test.step('2. Aceptar cookies si es necesario', async () => {
      // Buscar y aceptar cookies si aparece el banner
      const cookieButton = page.locator('[data-testid="cookie-accept"], [aria-label*="Aceptar"], button:has-text("Aceptar cookies"), button:has-text("Aceptar")').first();
      
      if (await cookieButton.isVisible({ timeout: 5000 })) {
        await cookieButton.click();
        await page.waitForTimeout(1000); // Esperar a que se procese la aceptación
      }
    });

    await test.step('3. Navegar a sección de localidades o búsqueda', async () => {
      // Buscar el menú de localidades o campo de búsqueda
      const locationSelector = page.locator(
        '[data-testid="location-selector"], ' +
        '[aria-label*="Localidades"], ' +
        'button:has-text("Localidades"), ' +
        'a:has-text("Localidades"), ' +
        '[href*="localidades"]'
      ).first();
      
      if (await locationSelector.isVisible({ timeout: 5000 })) {
        await locationSelector.click();
      } else {
        // Alternativa: buscar directamente Torremolinos
        const searchBox = page.locator('input[type="search"], input[placeholder*="ciudad"], input[placeholder*="localidad"]').first();
        if (await searchBox.isVisible()) {
          await searchBox.fill('Torremolinos');
          await page.keyboard.press('Enter');
        }
      }
    });

    await test.step('4. Seleccionar Andalucía', async () => {
      // Buscar enlace o botón de Andalucía
      const andaluciaLink = page.locator(
        'a:has-text("Andalucía"), ' +
        'button:has-text("Andalucía"), ' +
        '[data-region="andalucia"], ' +
        '[href*="andalucia"]'
      ).first();
      
      if (await andaluciaLink.isVisible({ timeout: 10000 })) {
        await andaluciaLink.click();
      }
    });

    await test.step('5. Seleccionar provincia de Málaga', async () => {
      // Buscar enlace o botón de Málaga
      const malagaLink = page.locator(
        'a:has-text("Málaga"), ' +
        'button:has-text("Málaga"), ' +
        '[data-province="malaga"], ' +
        '[href*="malaga"]'
      ).first();
      
      if (await malagaLink.isVisible({ timeout: 10000 })) {
        await malagaLink.click();
      }
    });

    await test.step('6. Seleccionar ciudad de Torremolinos', async () => {
      // Buscar enlace o botón de Torremolinos
      const torremolinosLink = page.locator(
        'a:has-text("Torremolinos"), ' +
        'button:has-text("Torremolinos"), ' +
        '[data-city="torremolinos"], ' +
        '[href*="torremolinos"]'
      ).first();
      
      if (await torremolinosLink.isVisible({ timeout: 10000 })) {
        await torremolinosLink.click();
      } else {
        // Alternativa: usar búsqueda directa si está disponible
        const searchInPage = page.locator('input[type="search"], input[placeholder*="buscar"]').first();
        if (await searchInPage.isVisible()) {
          await searchInPage.fill('Torremolinos');
          await page.keyboard.press('Enter');
        }
      }
      
      // Verificar que llegamos a la página de Torremolinos
      await expect(page).toHaveURL(/torremolinos/i, { timeout: 15000 });
    });

    await test.step('7. Extraer temperatura actual y sensación térmica', async () => {
      // Esperar a que la página cargue completamente
      await page.waitForLoadState('networkidle');
      
      // Extraer temperatura actual - probar múltiples selectores comunes
      let temperaturaActual = '';
      const tempSelectors = [
        '[data-testid="current-temperature"]',
        '.current-temp, .temperatura-actual',
        '.weather-now .temperature, .weather-current .temp',
        '.temp-now, .temperature-now',
        'span:has-text("°C"):first-of-type',
        '.main-temp, .principal-temp'
      ];
      
      for (const selector of tempSelectors) {
        const tempElement = page.locator(selector).first();
        if (await tempElement.isVisible({ timeout: 2000 })) {
          temperaturaActual = await tempElement.textContent() || '';
          break;
        }
      }
      
      // Extraer sensación térmica - probar múltiples selectores comunes  
      let sensacionTermica = '';
      const sensationSelectors = [
        '[data-testid="feels-like"]',
        '.feels-like, .sensacion-termica',
        '.weather-sensation, .temp-sensation',
        'span:has-text("Sensación"):parent()',
        '.thermal-sensation, .st-value',
        'span:has-text("Se siente"):parent()'
      ];
      
      for (const selector of sensationSelectors) {
        const sensationElement = page.locator(selector).first();
        if (await sensationElement.isVisible({ timeout: 2000 })) {
          sensacionTermica = await sensationElement.textContent() || '';
          break;
        }
      }
      
      // Capturar screenshot final de evidencia
      await page.screenshot({ 
        path: 'test-results/tc001-torremolinos-weather-final.png',
        fullPage: true 
      });
      
      // Validaciones de los datos extraídos
      console.log('🌡️ Datos meteorológicos extraídos de Torremolinos:');
      console.log(`📍 Temperatura actual: ${temperaturaActual}`);
      console.log(`🌡️ Sensación térmica: ${sensacionTermica}`);
      
      // Verificar que se extrajeron datos reales (no valores vacíos)
      expect(temperaturaActual).not.toBe('');
      expect(temperaturaActual).toMatch(/\d+.*°C?/); // Debe contener números y posiblemente °C
      
      if (sensacionTermica) {
        expect(sensacionTermica).toMatch(/\d+.*°C?/); // Debe contener números y posiblemente °C
      }
      
      // Verificar que estamos en la página correcta
      expect(page.url()).toMatch(/torremolinos/i);
      
      // Almacenar los datos extraídos para el reporte
      await page.evaluate((data) => {
        globalThis.testResults = {
          temperaturaActual: data.temp,
          sensacionTermica: data.sensation,
          timestamp: new Date().toISOString(),
          url: window.location.href
        };
      }, { temp: temperaturaActual, sensation: sensacionTermica });
    });
  });
});