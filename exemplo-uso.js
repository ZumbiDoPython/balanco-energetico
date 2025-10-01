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

async function exemploUso() {
  try {
    console.log('🚀 Iniciando exemplos de uso das funções SCDE...\n');

    // Exemplo 1: Inserir um novo registro
    console.log('📝 Inserindo novo registro...');
    const novoRegistro = await inserirSCDE({
      clientName: "Empresa ABC Ltda",
      periodRef: "202401",
      consumed: 1500.50,
      statusMeasurement: "ATIVO",
      origin: ["MANUAL"],
      group: "Grupo A"
    });
    
    if (novoRegistro.success) {
      console.log('✅ Registro inserido com sucesso:', novoRegistro.data);
    } else {
      console.log('❌ Erro ao inserir:', novoRegistro.error);
    }

    // Exemplo 2: Buscar por cliente
    console.log('\n🔍 Buscando registros por cliente...');
    const registrosCliente = await buscarSCDEPorCliente("Empresa ABC Ltda");
    
    if (registrosCliente.success) {
      console.log('✅ Registros encontrados:', registrosCliente.data.length);
      console.log(registrosCliente.data);
    } else {
      console.log('❌ Erro na busca:', registrosCliente.error);
    }

    // Exemplo 3: Buscar por período
    console.log('\n📅 Buscando registros por período...');
    const registrosPeriodo = await buscarSCDEPorPeriodo("202401");
    
    if (registrosPeriodo.success) {
      console.log('✅ Registros encontrados:', registrosPeriodo.data.length);
    } else {
      console.log('❌ Erro na busca:', registrosPeriodo.error);
    }

    // Exemplo 4: Buscar por cliente E período
    console.log('\n🎯 Buscando registros por cliente E período...');
    const registrosFiltrados = await buscarSCDEPorClienteEPeriodo("Empresa ABC Ltda", "202401");
    
    if (registrosFiltrados.success) {
      console.log('✅ Registros filtrados encontrados:', registrosFiltrados.data.length);
    } else {
      console.log('❌ Erro na busca:', registrosFiltrados.error);
    }

    // Exemplo 5: Buscar todos os registros
    console.log('\n📊 Buscando todos os registros...');
    const todosRegistros = await buscarTodosSCDE();
    
    if (todosRegistros.success) {
      console.log('✅ Total de registros:', todosRegistros.data.length);
    } else {
      console.log('❌ Erro na busca:', todosRegistros.error);
    }

  } catch (error) {
    console.error('❌ Erro geral:', error);
  } finally {
    // Desconectar do banco
    await desconectar();
    console.log('\n🔌 Desconectado do banco de dados');
  }
}

// Executar exemplos
exemploUso();
