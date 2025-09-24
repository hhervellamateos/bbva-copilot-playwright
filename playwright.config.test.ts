import { defineConfig, devices } from '@playwright/test';

/**
 * Configuración específica para el test de ElTiempo
 * Basado en la metodología MCP (Manual Context Protocol) de BBVA
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1, // Permitir reintentos para sitios externos
  workers: process.env.CI ? 1 : undefined,
  
  reporter: [
    ['html'],
    ['junit', { outputFile: 'test-results/junit-results.xml' }],
    ['list']
  ],
  
  use: {
    // Configuración específica para navegación externa
    baseURL: undefined, // No usar baseURL para sitios externos
    viewport: { width: 1920, height: 1080 }, // Viewport según AGENTS.md
    ignoreHTTPSErrors: true,
    
    // Evidencia obligatoria según metodología MCP
    screenshot: 'on', // Capturar siempre screenshots
    video: 'retain-on-failure', // Video solo en fallos
    trace: 'retain-on-failure', // Trace solo en fallos
    
    // Configuración de timeouts para sitios externos
    navigationTimeout: 30000,
    actionTimeout: 15000,
  },

  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        launchOptions: {
          channel: 'chrome',
          args: [
            '--disable-web-security', // Para sitios externos
            '--disable-features=VizDisplayCompositor',
            '--no-sandbox'
          ]
        }
      },
    },
  ],

  // Configuración global de timeouts
  expect: {
    timeout: 10000,
  },
  
  timeout: 60000, // Timeout total del test
});