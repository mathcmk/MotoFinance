const { DatabaseSync } = require('node:sqlite')
const path = require('node:path')

const caminhoBanco = path.join(__dirname, 'motofinance.db')
const db = new DatabaseSync(caminhoBanco)

// Excluir todas as manutenções
const resultado = db.prepare('DELETE FROM manutencoes').run()

console.log(`${resultado.changes} manutenções excluídas.`)

db.close()