require('dotenv').config();
const { 
  inserirSCDE, 
  buscarSCDEPorCliente, 
  buscarSCDEPorPeriodo,
  buscarSCDEPorClienteEPeriodo,
  buscarTodosSCDE,
  buscarSCDEPorId,
  desconectar
} = require('./src/database');

async function executarTestes() {
  console.log('🧪 TESTANDO FUNÇÕES SCDE');
  console.log('========================\n');

  try {
    // Teste 1: Inserir um registro
    console.log('📝 TESTE 1: Inserindo registro...');
    const resultadoInsercao = await inserirSCDE({
      clientName: "Empresa Teste",
      periodRef: "202401",
      consumed: 1000.50,
      statusMeasurement: "ATIVO",
      origin: ["MANUAL"],
      group: "Grupo Teste"
    });

    if (resultadoInsercao.success) {
      console.log('✅ Registro inserido com sucesso!');
      console.log(`   ID: ${resultadoInsercao.data.recordId}`);
      console.log(`   Cliente: ${resultadoInsercao.data.clientName}`);
      console.log(`   Período: ${resultadoInsercao.data.periodRef}`);
      console.log(`   Consumido: ${resultadoInsercao.data.consumed}`);
    } else {
      console.log('❌ Erro ao inserir:', resultadoInsercao.error);
    }

    // Teste 2: Buscar por cliente
    console.log('\n🔍 TESTE 2: Buscando por cliente...');
    const resultadoCliente = await buscarSCDEPorCliente("Empresa Teste");
    
    if (resultadoCliente.success) {
      console.log(`✅ Encontrados ${resultadoCliente.data.length} registros para o cliente`);
      resultadoCliente.data.forEach((reg, index) => {
        console.log(`   ${index + 1}. ID: ${reg.recordId}, Período: ${reg.periodRef}, Consumido: ${reg.consumed}`);
      });
    } else {
      console.log('❌ Erro na busca por cliente:', resultadoCliente.error);
    }

    // Teste 3: Buscar por período
    console.log('\n📅 TESTE 3: Buscando por período...');
    const resultadoPeriodo = await buscarSCDEPorPeriodo("202401");
    
    if (resultadoPeriodo.success) {
      console.log(`✅ Encontrados ${resultadoPeriodo.data.length} registros para o período`);
      resultadoPeriodo.data.forEach((reg, index) => {
        console.log(`   ${index + 1}. Cliente: ${reg.clientName}, Consumido: ${reg.consumed}`);
      });
    } else {
      console.log('❌ Erro na busca por período:', resultadoPeriodo.error);
    }

    // Teste 4: Buscar por cliente E período
    console.log('\n🎯 TESTE 4: Buscando por cliente E período...');
    const resultadoFiltrado = await buscarSCDEPorClienteEPeriodo("Empresa Teste", "202401");
    
    if (resultadoFiltrado.success) {
      console.log(`✅ Encontrados ${resultadoFiltrado.data.length} registros filtrados`);
      resultadoFiltrado.data.forEach((reg, index) => {
        console.log(`   ${index + 1}. ID: ${reg.recordId}, Consumido: ${reg.consumed}`);
      });
    } else {
      console.log('❌ Erro na busca filtrada:', resultadoFiltrado.error);
    }

    // Teste 5: Buscar todos os registros
    console.log('\n📊 TESTE 5: Buscando todos os registros...');
    const todosRegistros = await buscarTodosSCDE();
    
    if (todosRegistros.success) {
      console.log(`✅ Total de registros na tabela: ${todosRegistros.data.length}`);
      console.log('📋 Resumo dos registros:');
      todosRegistros.data.forEach((reg, index) => {
        console.log(`   ${index + 1}. ${reg.clientName} | ${reg.periodRef} | ${reg.consumed} | ${reg.origin.join(', ')}`);
      });
    } else {
      console.log('❌ Erro ao buscar todos os registros:', todosRegistros.error);
    }

    // Teste 6: Buscar por ID (usando o primeiro registro inserido)
    if (resultadoInsercao.success) {
      console.log('\n🔍 TESTE 6: Buscando por ID...');
      const resultadoId = await buscarSCDEPorId(resultadoInsercao.data.recordId);
      
      if (resultadoId.success && resultadoId.data) {
        console.log('✅ Registro encontrado por ID:');
        console.log(`   ID: ${resultadoId.data.recordId}`);
        console.log(`   Cliente: ${resultadoId.data.clientName}`);
        console.log(`   Período: ${resultadoId.data.periodRef}`);
        console.log(`   Consumido: ${resultadoId.data.consumed}`);
        console.log(`   Status: ${resultadoId.data.statusMeasurement}`);
        console.log(`   Origem: ${resultadoId.data.origin.join(', ')}`);
        console.log(`   Grupo: ${resultadoId.data.group}`);
        console.log(`   Criado em: ${resultadoId.data.createdAt}`);
      } else {
        console.log('❌ Erro ao buscar por ID:', resultadoId.error || 'Registro não encontrado');
      }
    }

    console.log('\n🎉 TESTES CONCLUÍDOS!');
    console.log('=====================');

  } catch (error) {
    console.error('❌ ERRO GERAL:', error);
  } finally {
    await desconectar();
    console.log('\n🔌 Desconectado do banco de dados');
  }
}

// Executar testes
executarTestes();
