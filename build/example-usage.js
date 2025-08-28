// Exemplo de como usar o servidor MCP
// Este arquivo demonstra as funcionalidades disponíveis
/**
 * RECURSOS DISPONÍVEIS:
 *
 * 1. Recursos (Resources):
 *    - mcp://exemplo/doc1 - Documentação da API
 *    - mcp://exemplo/config1 - Configuração do Servidor
 *    - mcp://exemplo/help1 - Guia de Ajuda
 *
 * 2. Ferramentas (Tools):
 *    - calculator: Operações matemáticas básicas
 *      Exemplo: { operation: "add", a: 5, b: 3 }
 *
 *    - weather: Informações meteorológicas simuladas
 *      Exemplo: { location: "São Paulo", units: "celsius" }
 *
 *    - timestamp: Timestamp atual
 *      Exemplo: {} (sem parâmetros)
 *
 * 3. Prompts:
 *    - analisar-codigo: Analisa código fornecido
 *      Exemplo: { codigo: "function hello() { return 'world'; }", linguagem: "javascript" }
 *
 *    - gerar-documentacao: Gera documentação para código
 *      Exemplo: { codigo: "function add(a, b) { return a + b; }", formato: "markdown" }
 *
 *    - resolver-problema: Ajuda com problemas de programação
 *      Exemplo: { problema: "Como implementar autenticação JWT?", contexto: "Usando Node.js e Express" }
 */
// Exemplos de uso das ferramentas:
export const exampleToolCalls = {
    calculator: {
        name: "calculator",
        arguments: {
            operation: "multiply",
            a: 15,
            b: 4,
        },
    },
    weather: {
        name: "weather",
        arguments: {
            location: "Rio de Janeiro",
            units: "celsius",
        },
    },
    timestamp: {
        name: "timestamp",
        arguments: {},
    },
};
export const examplePrompts = {
    analyzeCode: {
        name: "analisar-codigo",
        arguments: {
            codigo: `
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}
      `,
            linguagem: "javascript",
        },
    },
    generateDocs: {
        name: "gerar-documentacao",
        arguments: {
            codigo: `
class Calculator {
  add(a: number, b: number): number {
    return a + b;
  }
}
      `,
            formato: "markdown",
        },
    },
    solveProblem: {
        name: "resolver-problema",
        arguments: {
            problema: "Como implementar um sistema de cache em memória eficiente?",
            contexto: "Aplicação Node.js com alta concorrência",
        },
    },
};
export const exampleResources = [
    "mcp://exemplo/doc1",
    "mcp://exemplo/config1",
    "mcp://exemplo/help1",
];
console.log("Exemplos de uso do servidor MCP carregados!");
console.log("Ferramentas:", Object.keys(exampleToolCalls));
console.log("Prompts:", Object.keys(examplePrompts));
console.log("Recursos:", exampleResources.length);
//# sourceMappingURL=example-usage.js.map