require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

async function testarPgBouncer() {
  console.log('🧪 TESTANDO CONFIGURAÇÃO PGBOUNCER');
  console.log('===================================\n');

  console.log('📋 Configuração atual:');
  console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Configurado' : 'Não configurado');
  
  if (process.env.DATABASE_URL) {
    const url = process.env.DATABASE_URL;
    const hasPgbouncer = url.includes('pgbouncer=true');
    const hasConnectionLimit = url.includes('connection_limit');
    const hasSslMode = url.includes('sslmode');
    
    console.log('✅ pgbouncer=true:', hasPgbouncer ? 'SIM' : 'NÃO');
    console.log('✅ connection_limit:', hasConnectionLimit ? 'SIM' : 'NÃO');
    console.log('✅ sslmode:', hasSslMode ? 'SIM' : 'NÃO');
    
    if (hasPgbouncer) {
      console.log('\n🎯 Configuração PgBouncer detectada!');
      console.log('   - Prepared statements desabilitados');
      console.log('   - Usando simple queries');
      console.log('   - Conexão limitada por processo');
    }
  }

  const prisma = new PrismaClient({
    log: ['query', 'info', 'warn', 'error'],
  });
  
  try {
    console.log('\n🔌 Conectando ao banco...');
    await prisma.$connect();
    console.log('✅ Conectado com sucesso!');

    // Teste 1: Query simples
    console.log('\n📊 Teste 1: Query simples...');
    const result1 = await prisma.$queryRaw`SELECT 1 as test`;
    console.log('✅ Query simples funcionou:', result1);

    // Teste 2: Query com parâmetros
    console.log('\n📊 Teste 2: Query com parâmetros...');
    const result2 = await prisma.$queryRaw`SELECT NOW() as agora, 'teste' as parametro`;
    console.log('✅ Query com parâmetros funcionou:', result2);

    // Teste 3: Múltiplas queries
    console.log('\n📊 Teste 3: Múltiplas queries...');
    for (let i = 1; i <= 3; i++) {
      const result = await prisma.$queryRaw`SELECT ${i} as numero`;
      console.log(`   Query ${i}:`, result[0].numero);
    }
    console.log('✅ Múltiplas queries funcionaram!');

    // Teste 4: Verificar tabela SCDE
    console.log('\n📊 Teste 4: Verificar tabela SCDE...');
    const tabelas = await prisma.$queryRaw`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = 'SCDE'
    `;
    
    if (tabelas.length > 0) {
      console.log('✅ Tabela SCDE existe!');
      
      const count = await prisma.$queryRaw`SELECT COUNT(*) as total FROM "SCDE"`;
      console.log(`📈 Total de registros: ${count[0].total}`);
    } else {
      console.log('❌ Tabela SCDE não existe');
    }

    console.log('\n🎉 TODOS OS TESTES PGBOUNCER PASSARAM!');
    console.log('✅ Configuração funcionando corretamente');

  } catch (error) {
    console.log('❌ Erro:', error.message);
    
    if (error.message.includes('prepared statement')) {
      console.log('\n💡 SOLUÇÃO:');
      console.log('   Adicione ?pgbouncer=true&connection_limit=1&sslmode=require');
      console.log('   ao final da sua DATABASE_URL');
    }
    
    if (error.message.includes('Authentication failed')) {
      console.log('\n💡 SOLUÇÃO:');
      console.log('   Verifique suas credenciais no arquivo .env');
      console.log('   Veja env-example.txt para exemplos');
    }
    
  } finally {
    await prisma.$disconnect();
    console.log('\n🔌 Desconectado do banco');
  }
}

testarPgBouncer();
