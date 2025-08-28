#!/usr/bin/env node

// Demonstração visual do servidor MCP
console.log('🚀 DEMONSTRAÇÃO DO SERVIDOR MCP');
console.log('================================\n');

// Importar os exemplos
import { exampleToolCalls, examplePrompts, exampleResources } from './build/example-usage.js';

console.log('📋 RECURSOS DISPONÍVEIS:');
console.log('------------------------');
exampleResources.forEach((resource, index) => {
  console.log(`${index + 1}. ${resource}`);
});

console.log('\n🔧 FERRAMENTAS DISPONÍVEIS:');
console.log('---------------------------');
Object.entries(exampleToolCalls).forEach(([name, config]) => {
  console.log(`${name.toUpperCase()}:`);
  console.log(`  Nome: ${config.name}`);
  console.log(`  Argumentos:`, JSON.stringify(config.arguments, null, 4));
  console.log('');
});

console.log('💬 PROMPTS DISPONÍVEIS:');
console.log('-----------------------');
Object.entries(examplePrompts).forEach(([name, config]) => {
  console.log(`${name.toUpperCase()}:`);
  console.log(`  Nome: ${config.name}`);
  console.log(`  Argumentos:`, Object.keys(config.arguments));
  console.log('');
});

console.log('✅ COMO TESTAR:');
console.log('---------------');
console.log('1. Execute: npm start');
console.log('2. O servidor ficará aguardando conexões via stdin/stdout');
console.log('3. Use um cliente MCP (como Claude Desktop) para conectar');
console.log('4. Teste as funcionalidades listadas acima');

console.log('\n📖 DOCUMENTAÇÃO:');
console.log('----------------');
console.log('- README.md: Visão geral do projeto');
console.log('- USAGE.md: Guia detalhado de uso');
console.log('- test-manual.md: Guia de testes manuais');

console.log('\n🎯 SERVIDOR PRONTO PARA USO!');
