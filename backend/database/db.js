const { DatabaseSync } = require('node:sqlite')
const path = require('node:path')

const caminhoBanco = path.join(__dirname, 'motofinance.db')

const db = new DatabaseSync(caminhoBanco)

db.exec(`
    CREATE TABLE IF NOT EXISTS configuracoes (
        id INTEGER PRIMARY KEY,
        percentual_combustivel REAL NOT NULL DEFAULT 25,
        percentual_manutencao REAL NOT NULL DEFAULT 15,

        CHECK (id = 1),
        CHECK (
            percentual_combustivel >= 0
            AND percentual_manutencao >= 0
            AND percentual_combustivel + percentual_manutencao <= 100
        )
    );
`)

db.prepare(`
    INSERT OR IGNORE INTO configuracoes (
        id,
        percentual_combustivel,
        percentual_manutencao
    )
    VALUES (1, 25, 15)
`).run()


db.exec(`
    CREATE TABLE IF NOT EXISTS lancamentos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        data TEXT NOT NULL,
        aplicativo TEXT NOT NULL,
        valor_centavos INTEGER NOT NULL,
        observacoes TEXT,
        criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

        CHECK (valor_centavos > 0),

        CHECK (
            aplicativo IN (
                'ifood',
                '99food',
                'lalamove',
                'mercadolivre'
            )
        )
    );
`)

db.exec(`
        CREATE TABLE IF NOT EXISTS manutencoes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        data TEXT NOT NULL,
        servico TEXT NOT NULL,
        valor_centavos INTEGER NOT NULL,
        quilometragem INTEGER NOT NULL,
        observacoes TEXT,
        criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

        CHECK (valor_centavos > 0),

        CHECK (quilometragem >= 0)
        )
    `)

db.exec(`
        CREATE TABLE IF NOT EXISTS abastecimentos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            data TEXT NOT NULL,
            posto TEXT NOT NULL,
            tipo_combustivel TEXT NOT NULL,
            valor_centavos INTEGER NOT NULL,
            valor_desconto_centavos INTEGER NOT NULL DEFAULT 0,
            litro_mililitros INTEGER NOT NULL,
            quilometragem INTEGER NOT NULL,
            observacoes TEXT,
            criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

            CHECK (litro_mililitros > 0),
            CHECK (quilometragem >= 0),
            CHECK (valor_centavos >= 0),
            CHECK (valor_desconto_centavos >= 0),
            CHECK (valor_desconto_centavos <= valor_centavos)
        );
    `)

    
module.exports = db