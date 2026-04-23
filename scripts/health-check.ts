import axios from 'axios';

const ENDPOINTS = [
  'http://localhost:3000',
];

async function checkHealth() {
  console.log('[SYSTEM HEALTH BOT]: Iniciando monitoreo de endpoints...');
  
  for (const endpoint of ENDPOINTS) {
    try {
      const response = await axios.get(endpoint, { timeout: 5000 });
      console.log(`[OK] ${endpoint} - Status: ${response.status}`);
    } catch (error: unknown) {
      if (error && typeof error === 'object' && 'code' in error && error.code === 'ECONNREFUSED') {
        console.warn(`[WARN] ${endpoint} - El servidor no está corriendo (ECONNREFUSED).`);
      } else if (error instanceof Error) {
        console.error(`[ERROR] ${endpoint} - ${error.message}`);
      } else {
        console.error(`[ERROR] ${endpoint} - Ocurrió un error desconocido.`);
      }
    }
  }
  
  console.log('[SYSTEM HEALTH BOT]: Monitoreo completado.');
}

checkHealth();
