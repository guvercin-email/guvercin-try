// The browser demo resolves every application API request to its in-memory mock.
const base = 'https://guvercin-demo.invalid'
export const apiReady = Promise.resolve()
export const apiUrl = (path) => new URL(path, base).href
