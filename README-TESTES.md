# Testes das Funções SCDE

Este diretório contém vários arquivos de teste para as funções SCDE.

## 📁 Arquivos de Teste

### 1. `teste-simulado.js`
**Teste sem conexão com banco** - Simula as funções em memória
```bash
node teste-simulado.js
```
- ✅ Sempre funciona
- 🧪 Testa a lógica das funções
- 📊 Mostra como as funções se comportam

### 2. `teste-simples.js`
**Teste básico de conexão** - Verifica se consegue conectar ao banco
```bash
node teste-simples.js
```
- 🔌 Testa conexão com PostgreSQL
- 📋 Verifica se a tabela SCDE existe
- 📊 Conta registros existentes

### 3. `teste-conexao.js`
**Teste completo de conexão** - Verifica conexão e cria tabela se necessário
```bash
node teste-conexao.js
```
- 🔌 Testa conexão completa
- 🏗️ Cria tabela SCDE se não existir
- 📊 Mostra estrutura da tabela

### 4. `teste-funcoes.js`
**Teste completo das funções** - Testa todas as funções com o banco real
```bash
node teste-funcoes.js
```
- 📝 Testa inserção de dados
- 🔍 Testa todas as funções de busca
- 📊 Mostra resultados reais

## 🚀 Como Executar

### Passo 1: Instalar dependências
```bash
npm install
```

### Passo 2: Configurar banco
```bash
npx prisma generate
npx prisma db push
```

### Passo 3: Executar testes

**Para testar sem banco (sempre funciona):**
```bash
node teste-simulado.js
```

**Para testar conexão:**
```bash
node teste-simples.js
```

**Para testar funções completas:**
```bash
node teste-funcoes.js
```

## 📊 Resultados Esperados

### Teste Simulado
- ✅ Inserção de registro
- ✅ Busca por cliente
- ✅ Busca por período  
- ✅ Busca combinada
- ✅ Busca todos os registros
- ✅ Busca por ID

### Teste com Banco
- 🔌 Conexão estabelecida
- 📝 Registro inserido
- 🔍 Registros encontrados
- 📊 Dados exibidos corretamente

## 🛠️ Solução de Problemas

### Erro de Conexão
Se houver erro de conexão, verifique:
1. ✅ Arquivo `.env` configurado
2. ✅ Credenciais corretas
3. ✅ Banco acessível

### Erro de Prepared Statements
Se houver erro "prepared statement already exists":
1. 🔧 **Use PgBouncer com configuração correta:**
   ```bash
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:6543/DB?pgbouncer=true&connection_limit=1&sslmode=require"
   ```
2. 🔄 Use `teste-simulado.js` para testar lógica
3. 🔄 Execute testes em ambiente limpo

### Configuração do .env
Para evitar problemas com prepared statements, use:
- **PgBouncer (porta 6543):** `?pgbouncer=true&connection_limit=1&sslmode=require`
- **Conexão direta (porta 5432):** `?sslmode=require`

Veja `env-example.txt` para exemplos completos.

## 💡 Dicas

- Use `teste-simulado.js` para desenvolvimento rápido
- Use `teste-funcoes.js` para validação completa
- Use `teste-simples.js` para diagnóstico de conexão
