// jest.config.cjs
module.exports = {
  // Simula un navegador
  testEnvironment: 'jsdom',

  // Transforma .js/.jsx/.ts/.tsx con Babel
  transform: {
    '^.+\\.[tj]sx?$': ['babel-jest', { configFile: './babel.config.cjs' }]
  },

  // Polyfills y matchers extra
  setupFiles: ['./jest.setup.js'],           // <<< aquí
  setupFilesAfterEnv: ['@testing-library/jest-dom'],

  // Ignora imports de CSS
  moduleNameMapper: {
    '\\.(css|less|sass|scss)$': 'identity-obj-proxy'
  },

  // Qué extensiones resolver
  moduleFileExtensions: ['js', 'jsx', 'json', 'node']
};
