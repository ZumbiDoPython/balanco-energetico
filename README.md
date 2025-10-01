# Balanço Energético - API com Prisma

Sistema para gerenciamento de dados de balanço energético usando Prisma e PostgreSQL.

## 🚀 Funcionalidades

- ✅ Conexão com PostgreSQL via Prisma
- ✅ Configuração otimizada para PgBouncer
- ✅ Funções de inserção e busca de dados
- ✅ Filtros por cliente e período
- ✅ Testes automatizados
- ✅ Documentação completa

## 📊 Estrutura da Tabela SCDE

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `recordId` | BigInt | ID único (auto-incremento) |
| `created_at` | Timestamp | Data de criação |
| `clientName` | Text | Nome do cliente |
| `periodRef` | Text | Período de referência (6 caracteres) |
| `consumed` | Numeric | Valor consumido |
| `statusMeasurement` | Text | Status da medição |
| `origin` | Text[] | Origem dos dados (array) |
| `group` | Text | Grupo |

## 🛠️ Instalação

1. **Clone o repositório:**
```bash
git clone https://github.com/SEU_USUARIO/balanco-energetico.git
cd balanco-energetico
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Configure o banco de dados:**
```bash
# Copie o arquivo de exemplo
cp env-example.txt .env

# Edite o .env com suas credenciais
# DATABASE_URL="postgresql://USER:PASSWORD@HOST:6543/DB?pgbouncer=true&connection_limit=1&sslmode=require"
```

4. **Configure o Prisma:**
```bash
npx prisma generate
npx prisma db push
```

## 🧪 Testes

### Teste Simulado (sem banco)
```bash
node teste-simulado.js
```

### Teste de Conexão
```bash
node teste-simples.js
```

### Teste Completo das Funções
```bash
node teste-funcoes.js
```

### Teste PgBouncer
```bash
node teste-pgbouncer.js
```

## 📚 Funções Disponíveis

### Inserção
- `inserirSCDE(dados)` - Criar novo registro

### Busca
- `buscarSCDEPorCliente(clientName)` - Filtrar por nome do cliente
- `buscarSCDEPorPeriodo(periodRef)` - Filtrar por período
- `buscarSCDEPorClienteEPeriodo(clientName, periodRef)` - Filtrar por cliente E período
- `buscarTodosSCDE()` - Buscar todos os registros
- `buscarSCDEPorId(recordId)` - Buscar por ID

## 💡 Exemplo de Uso

```javascript
const { 
  inserirSCDE, 
  buscarSCDEPorCliente, 
  buscarSCDEPorClienteEPeriodo 
} = require('./src/database');

// Inserir novo registro
const resultado = await inserirSCDE({
  clientName: "Empresa ABC",
  periodRef: "202401",
  consumed: 1500.50,
  statusMeasurement: "ATIVO",
  origin: ["MANUAL"],
  group: "Grupo A"
});

// Buscar por cliente
const registros = await buscarSCDEPorCliente("Empresa ABC");

// Buscar por cliente e período
const filtrados = await buscarSCDEPorClienteEPeriodo("Empresa ABC", "202401");
```

## 🔧 Configuração PgBouncer

Para evitar problemas com prepared statements, use:

```bash
# PgBouncer (recomendado)
DATABASE_URL="postgresql://USER:PASSWORD@HOST:6543/DB?pgbouncer=true&connection_limit=1&sslmode=require"

# Conexão direta (alternativa)
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DB?sslmode=require"
```

## 📁 Estrutura do Projeto

```
balanco-energetico/
├── src/
│   └── database.js          # Funções principais
├── prisma/
│   └── schema.prisma        # Schema do banco
├── teste-*.js               # Arquivos de teste
├── exemplo-uso.js           # Exemplo de uso
├── package.json             # Dependências
├── README.md                # Este arquivo
├── README-TESTES.md         # Documentação dos testes
└── env-example.txt          # Exemplo de configuração
```

## 🚨 Solução de Problemas

### Erro de Prepared Statements
Se houver erro "prepared statement already exists":
1. Use a configuração PgBouncer: `?pgbouncer=true&connection_limit=1&sslmode=require`
2. Execute `node teste-simulado.js` para testar a lógica

### Erro de Conexão
1. Verifique as credenciais no arquivo `.env`
2. Confirme se o banco está acessível
3. Teste com `node teste-simples.js`

## 📄 Licença

MIT

## 👨‍💻 Autor

[Seu Nome]

---

**Desenvolvido com ❤️ usando Prisma e PostgreSQL**