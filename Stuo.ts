// Crear un archivo global setup (setup.ts) robusto para Playwright
// para el demo de PrestaShop usando buenas prácticas.
// Incluir:
// - Generador de correo electrónico aleatorio
// - Manejo adecuado de errores (try/catch)
// - Esperas explícitas (networkidle)
// - Guardar el estado de sesión en "storageState.json"
// - Logs en consola para depuración
// - Verificar que el login fue exitoso comprobando un elemento de la UI del usuario
// - Usar el navegador chromium
// - Exportar una función asíncrona por defecto