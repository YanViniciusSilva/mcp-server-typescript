#!/usr/bin/env node

// Teste direto do servidor MCP
import { spawn } from 'child_process';

console.log('🔍 Teste Direto do Servidor MCP');
console.log('==============================\n');

const server = spawn('node', ['build/server.js'], {
  stdio: ['pipe', 'pipe', 'pipe'],
  env: { ...process.env, NODE_ENV: 'development' }
});

let hasResponse = false;

// Capturar stderr (logs do servidor)
server.stderr.on('data', (data) => {
  const message = data.toString();
  console.log('📋 [SERVIDOR LOG]:', message.trim());
});

// Capturar stdout (respostas JSON-RPC)
server.stdout.on('data', (data) => {
  hasResponse = true;
  const message = data.toString();
  console.log('📤 [RESPOSTA JSON]:', message.trim());
});

// Capturar erros
server.on('error', (error) => {
  console.log('❌ [ERRO PROCESSO]:', error.message);
});

server.on('close', (code) => {
  console.log(`\n🔚 Servidor encerrado com código: ${code}`);
  console.log(`📊 Recebeu resposta: ${hasResponse ? 'SIM' : 'NÃO'}`);
});

// Aguardar um pouco para inicialização
setTimeout(() => {
  console.log('\n📥 Enviando mensagem de inicialização...');
  
  const initMessage = {
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: {
        name: 'test-direct',
        version: '1.0.0'
      }
    }
  };
  
  const messageStr = JSON.stringify(initMessage) + '\n';
  console.log('📝 Mensagem:', JSON.stringify(initMessage, null, 2));
  
  server.stdin.write(messageStr);
  
  // Aguardar resposta
  setTimeout(() => {
    console.log('\n⏰ Aguardando resposta...');
    
    setTimeout(() => {
      console.log('\n🛑 Encerrando teste...');
      server.kill('SIGTERM');
    }, 2000);
  }, 1000);
  
}, 1000);
