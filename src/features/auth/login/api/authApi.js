// src/features/auth/login/api/authApi.js
// Simula una llamada a backend
export const login = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === 'test@example.com' && password === '123456') {
        resolve({ id: 1, name: 'Usuario Test', email });
      } else {
        reject(new Error('Credenciales inválidas'));
      }
    }, 500);
  });
};