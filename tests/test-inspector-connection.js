#!/usr/bin/env node

// Script para testar conexão com MCP Inspector
import { spawn } from 'child_process';

console.log('🔧 Diagnóstico da Conexão MCP Inspector');
console.log('=====================================\n');

// Testar se o servidor responde corretamente
console.log('1️⃣ Testando servidor standalone...');

const server = spawn('node', ['build/server.js'], {
  stdio: ['pipe', 'pipe', 'pipe']
});

server.stderr.on('data', (data) => {
  console.log('📋 Log do servidor:', data.toString().trim());
});

server.stdout.on('data', (data) => {
  console.log('📤 Saída do servidor:', data.toString().trim());
});

server.on('error', (error) => {
  console.log('❌ Erro do servidor:', error.message);
});

// Testar mensagem de inicialização MCP
setTimeout(() => {
  console.log('\n2️⃣ Enviando mensagem de inicialização MCP...');
  
  const initMessage = {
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
        name: 'test-inspector',
        version: '1.0.0'
      }
    }
  };
  
  const messageStr = JSON.stringify(initMessage) + '\n';
  console.log('📥 Enviando:', JSON.stringify(initMessage, null, 2));
  
  server.stdin.write(messageStr);
}, 1000);

// Aguardar resposta
setTimeout(() => {
  console.log('\n3️⃣ Encerrando teste...');
  server.kill('SIGTERM');
  
  setTimeout(() => {
    console.log('\n✅ Diagnóstico concluído!');
    console.log('Se você viu logs do servidor acima, o servidor está funcionando.');
    console.log('O problema pode estar na configuração da interface web.');
    process.exit(0);
  }, 500);
}, 3000);
