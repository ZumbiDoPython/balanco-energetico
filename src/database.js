const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Função para inserir um novo registro SCDE
async function inserirSCDE(dados) {
  try {
    const scde = await prisma.sCDE.create({
      data: {
        clientName: dados.clientName || null,
        periodRef: dados.periodRef || null,
        consumed: dados.consumed ? parseFloat(dados.consumed) : null,
        statusMeasurement: dados.statusMeasurement || null,
        origin: dados.origin || [],
        group: dados.group || null
      }
    });
    return { success: true, data: scde };
  } catch (error) {
    console.error('Erro ao inserir SCDE:', error);
    return { success: false, error: error.message };
  }
}

// Função para buscar registros SCDE por clientName
async function buscarSCDEPorCliente(clientName) {
  try {
    const registros = await prisma.sCDE.findMany({
      where: {
        clientName: clientName
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    return { success: true, data: registros };
  } catch (error) {
    console.error('Erro ao buscar SCDE por cliente:', error);
    return { success: false, error: error.message };
  }
}

// Função para buscar registros SCDE por periodRef
async function buscarSCDEPorPeriodo(periodRef) {
  try {
    const registros = await prisma.sCDE.findMany({
      where: {
        periodRef: periodRef
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    return { success: true, data: registros };
  } catch (error) {
    console.error('Erro ao buscar SCDE por período:', error);
    return { success: false, error: error.message };
  }
}

// Função para buscar registros SCDE por clientName E periodRef
async function buscarSCDEPorClienteEPeriodo(clientName, periodRef) {
  try {
    const registros = await prisma.sCDE.findMany({
      where: {
        clientName: clientName,
        periodRef: periodRef
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    return { success: true, data: registros };
  } catch (error) {
    console.error('Erro ao buscar SCDE por cliente e período:', error);
    return { success: false, error: error.message };
  }
}

// Função para buscar todos os registros SCDE
async function buscarTodosSCDE() {
  try {
    const registros = await prisma.sCDE.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
    return { success: true, data: registros };
  } catch (error) {
    console.error('Erro ao buscar todos os SCDE:', error);
    return { success: false, error: error.message };
  }
}

// Função para buscar registro SCDE por ID
async function buscarSCDEPorId(recordId) {
  try {
    const registro = await prisma.sCDE.findUnique({
      where: {
        recordId: BigInt(recordId)
      }
    });
    return { success: true, data: registro };
  } catch (error) {
    console.error('Erro ao buscar SCDE por ID:', error);
    return { success: false, error: error.message };
  }
}

// Função para desconectar do banco
async function desconectar() {
  await prisma.$disconnect();
}

module.exports = {
  inserirSCDE,
  buscarSCDEPorCliente,
  buscarSCDEPorPeriodo,
  buscarSCDEPorClienteEPeriodo,
  buscarTodosSCDE,
  buscarSCDEPorId,
  desconectar
};
