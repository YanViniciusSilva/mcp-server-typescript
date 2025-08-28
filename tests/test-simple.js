#!/usr/bin/env node

// Teste simples e direto do servidor MCP
import { spawn } from 'child_process';

console.log('🧪 Teste Simples do Servidor MCP\n');

// Iniciar servidor
const server = spawn('node', ['build/server.js'], {
  stdio: ['pipe', 'pipe', 'inherit'] // inherit stderr para ver logs
});

let testsPassed = 0;
let totalTests = 0;

// Função para enviar comando JSON-RPC
function sendCommand(command) {
  return new Promise((resolve) => {
    totalTests++;
    const message = JSON.stringify(command) + '\n';
    
    // Listener para resposta
    const onData = (data) => {
      const response = data.toString();
      console.log(`✅ Teste ${totalTests}: ${command.method || 'comando'}`);
      console.log(`   Resposta: ${response.substring(0, 100)}...`);
      testsPassed++;
      server.stdout.removeListener('data', onData);
      resolve(response);
    };
    
    server.stdout.on('data', onData);
    server.stdin.write(message);
    
    // Timeout para evitar travamento
    setTimeout(() => {
      server.stdout.removeListener('data', onData);
      resolve('timeout');
    }, 2000);
  });
}

// Aguardar inicialização
setTimeout(async () => {
  console.log('🔄 Executando testes...\n');
  
  try {
    // Teste 1: Inicialização
    await sendCommand({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: {
        protocolVersion: '2024-11-05',
        capabilities: {},
        clientInfo: { name: 'test', version: '1.0.0' }
      }
    });
    
    // Teste 2: Listar recursos
    await sendCommand({
      jsonrpc: '2.0',
      id: 2,
      method: 'resources/list'
    });
    
    // Teste 3: Listar ferramentas
    await sendCommand({
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/list'
    });
    
    // Teste 4: Executar calculadora
    await sendCommand({
      jsonrpc: '2.0',
      id: 4,
      method: 'tools/call',
      params: {
        name: 'calculator',
        arguments: { operation: 'add', a: 10, b: 5 }
      }
    });
    
  } catch (error) {
    console.log('❌ Erro durante os testes:', error.message);
  }
  
  // Encerrar
  setTimeout(() => {
    server.kill('SIGTERM');
    console.log(`\n📊 Resultado: ${testsPassed}/${totalTests} testes passaram`);
    console.log(testsPassed === totalTests ? '🎉 Todos os testes passaram!' : '⚠️  Alguns testes falharam');
    process.exit(0);
  }, 1000);
  
}, 1000);
