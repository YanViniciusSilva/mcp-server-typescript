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
export declare const exampleToolCalls: {
    calculator: {
        name: string;
        arguments: {
            operation: string;
            a: number;
            b: number;
        };
    };
    weather: {
        name: string;
        arguments: {
            location: string;
            units: string;
        };
    };
    timestamp: {
        name: string;
        arguments: {};
    };
};
export declare const examplePrompts: {
    analyzeCode: {
        name: string;
        arguments: {
            codigo: string;
            linguagem: string;
        };
    };
    generateDocs: {
        name: string;
        arguments: {
            codigo: string;
            formato: string;
        };
    };
    solveProblem: {
        name: string;
        arguments: {
            problema: string;
            contexto: string;
        };
    };
};
export declare const exampleResources: string[];
//# sourceMappingURL=example-usage.d.ts.map