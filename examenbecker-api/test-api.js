/**
 * SCRIPT DE PRUEBA MVP WORKANA
 * Ejecutar con: node test-api.js
 */
async function runTests() {
  const API_URL = 'http://localhost:3002';
  const testUser = {
    email: `freelancer_${Math.floor(Math.random() * 1000)}@test.com`,
    password: 'Password123!',
    name: 'Becker Tester'
  };

  console.log('🚀 Iniciando validación de API y Supabase...\n');

  try {
    // 1. Probar Registro
    console.log('Paso 1: Registrando nuevo freelancer...');
    const regRes = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testUser)
    });
    const regData = await regRes.json();
    if (regRes.ok) console.log('✅ Usuario creado en PostgreSQL/Supabase:', regData.id);
    else throw new Error(JSON.stringify(regData));

    // 2. Probar Login
    console.log('\nPaso 2: Autenticando para obtener JWT...');
    const loginRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testUser.email, password: testUser.password })
    });
    const loginData = await loginRes.json();
    if (loginRes.ok) {
      console.log('✅ Login exitoso. JWT generado correctamente.');
      console.log('🔑 Token:', loginData.access_token.substring(0, 15) + '...');
    } else throw new Error(JSON.stringify(loginData));

    console.log('\n🎉 CONCLUSIÓN: El backend está enlazado correctamente con Supabase.');
    console.log('Ya puedes proceder a subir tus cambios a GitHub de forma segura.');

  } catch (err) {
    console.error('\n❌ ERROR EN LA PRUEBA:', err.message);
    console.log('Asegúrate de que la API esté corriendo (npm run start:dev) y el .env configurado.');
  }
}

runTests();