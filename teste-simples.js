require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

async function testeSimples() {
  console.log('🧪 TESTE SIMPLES DE CONEXÃO');
  console.log('===========================\n');

  const prisma = new PrismaClient();
  
  try {
    console.log('🔌 Conectando ao banco...');
    await prisma.$connect();
    console.log('✅ Conectado com sucesso!');

    // Teste básico
    console.log('\n📊 Testando query básica...');
    const result = await prisma.$queryRaw`SELECT NOW() as agora`;
    console.log('✅ Query funcionou! Hora atual:', result[0].agora);

    // Verificar tabela SCDE
    console.log('\n🔍 Verificando tabela SCDE...');
    const tabelas = await prisma.$queryRaw`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = 'SCDE'
    `;
    
    if (tabelas.length > 0) {
      console.log('✅ Tabela SCDE existe!');
      
      // Contar registros
      const count = await prisma.$queryRaw`SELECT COUNT(*) as total FROM "SCDE"`;
      console.log(`📈 Total de registros: ${count[0].total}`);
      
    } else {
      console.log('❌ Tabela SCDE não existe');
    }

  } catch (error) {
    console.log('❌ Erro:', error.message);
  } finally {
    await prisma.$disconnect();
    console.log('\n🔌 Desconectado');
  }
}

testeSimples();
