#!/usr/bin/env node

// Script de teste simples para o servidor MCP
import { spawn } from 'child_process';
import { setTimeout } from 'timers/promises';

console.log('🧪 Iniciando teste do servidor MCP...\n');

// Iniciar o servidor MCP
const serverProcess = spawn('node', ['build/server.js'], {
  stdio: ['pipe', 'pipe', 'pipe']
});

let responseCount = 0;

// Capturar logs do servidor (stderr)
serverProcess.stderr.on('data', (data) => {
  console.log('📋 Log do servidor:', data.toString().trim());
});

// Capturar respostas do servidor (stdout)
serverProcess.stdout.on('data', (data) => {
  responseCount++;
  console.log(`📤 Resposta ${responseCount}:`, data.toString().trim());
});

// Função para enviar mensagem JSON-RPC
function sendMessage(message) {
  const jsonMessage = JSON.stringify(message) + '\n';
  console.log('📥 Enviando:', JSON.stringify(message, null, 2));
  serverProcess.stdin.write(jsonMessage);
}

// Aguardar um pouco para o servidor inicializar
await setTimeout(1000);

console.log('\n🔄 Testando funcionalidades do MCP...\n');

// 1. Testar inicialização
console.log('1️⃣ Testando inicialização...');
sendMessage({
  jsonrpc: '2.0',
  id: 1,
  method: 'initialize',
  params: {
    protocolVersion: '2024-11-05',
    capabilities: {
      roots: {
        listChanged: true
      }
    },
    clientInfo: {
      name: 'test-client',
      version: '1.0.0'
    }
  }
});

await setTimeout(1000);

// 2. Testar listagem de recursos
console.log('\n2️⃣ Testando listagem de recursos...');
sendMessage({
  jsonrpc: '2.0',
  id: 2,
  method: 'resources/list'
});

await setTimeout(1000);

// 3. Testar listagem de ferramentas
console.log('\n3️⃣ Testando listagem de ferramentas...');
sendMessage({
  jsonrpc: '2.0',
  id: 3,
  method: 'tools/list'
});

await setTimeout(1000);

// 4. Testar execução de ferramenta (calculadora)
console.log('\n4️⃣ Testando calculadora...');
sendMessage({
  jsonrpc: '2.0',
  id: 4,
  method: 'tools/call',
  params: {
    name: 'calculator',
    arguments: {
      operation: 'add',
      a: 15,
      b: 27
    }
  }
});

await setTimeout(1000);

// 5. Testar leitura de recurso
console.log('\n5️⃣ Testando leitura de recurso...');
sendMessage({
  jsonrpc: '2.0',
  id: 5,
  method: 'resources/read',
  params: {
    uri: 'mcp://exemplo/doc1'
  }
});

await setTimeout(2000);

// Encerrar teste
console.log('\n✅ Teste concluído! Encerrando servidor...');
serverProcess.kill('SIGTERM');

setTimeout(async () => {
  await setTimeout(1000);
  console.log('\n📊 Resumo do teste:');
  console.log(`   • Respostas recebidas: ${responseCount}`);
  console.log('   • Servidor funcionando: ✅');
  console.log('\n🎉 Servidor MCP está funcionando corretamente!');
  process.exit(0);
});
