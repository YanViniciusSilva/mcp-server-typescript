// Manipuladores de prompts MCP
import { ListPromptsRequestSchema, GetPromptRequestSchema, } from "@modelcontextprotocol/sdk/types.js";
// Prompts de exemplo
const examplePrompts = [
    {
        name: "analisar-codigo",
        description: "Analisa e revisa código fornecido",
        arguments: [
            {
                name: "codigo",
                description: "Código a ser analisado",
                required: true,
            },
            {
                name: "linguagem",
                description: "Linguagem de programação (ex: javascript, python, typescript)",
                required: false,
            },
        ],
    },
    {
        name: "gerar-documentacao",
        description: "Gera documentação para uma função ou classe",
        arguments: [
            {
                name: "codigo",
                description: "Código da função ou classe",
                required: true,
            },
            {
                name: "formato",
                description: "Formato da documentação (markdown, jsdoc, etc.)",
                required: false,
            },
        ],
    },
    {
        name: "resolver-problema",
        description: "Ajuda a resolver um problema de programação",
        arguments: [
            {
                name: "problema",
                description: "Descrição do problema",
                required: true,
            },
            {
                name: "contexto",
                description: "Contexto adicional ou código relacionado",
                required: false,
            },
        ],
    },
];
export function setupPromptHandlers(server) {
    // Listar prompts disponíveis
    server.setRequestHandler(ListPromptsRequestSchema, async () => {
        const prompts = examplePrompts.map((prompt) => ({
            name: prompt.name,
            description: prompt.description,
            arguments: prompt.arguments,
        }));
        return { prompts };
    });
    // Obter prompt específico
    server.setRequestHandler(GetPromptRequestSchema, async (request) => {
        const { name, arguments: args } = request.params;
        const promptTemplate = examplePrompts.find((p) => p.name === name);
        if (!promptTemplate) {
            throw new Error(`Prompt não encontrado: ${name}`);
        }
        let promptText = "";
        switch (name) {
            case "analisar-codigo": {
                const codigo = args?.codigo || "";
                const linguagem = args?.linguagem || "javascript";
                promptText = `Por favor, analise o seguinte código ${linguagem} e forneça feedback sobre:

1. Qualidade do código
2. Possíveis melhorias
3. Problemas de performance
4. Boas práticas
5. Segurança

Código a ser analisado:
\`\`\`${linguagem}
${codigo}
\`\`\`

Forneça uma análise detalhada e sugestões construtivas.`;
                break;
            }
            case "gerar-documentacao": {
                const codigo = args?.codigo || "";
                const formato = args?.formato || "markdown";
                promptText = `Gere documentação completa no formato ${formato} para o seguinte código:

\`\`\`
${codigo}
\`\`\`

A documentação deve incluir:
1. Descrição da função/classe
2. Parâmetros e tipos
3. Valor de retorno
4. Exemplos de uso
5. Notas importantes ou limitações`;
                break;
            }
            case "resolver-problema": {
                const problema = args?.problema || "";
                const contexto = args?.contexto || "";
                promptText = `Ajude-me a resolver o seguinte problema de programação:

**Problema:**
${problema}

${contexto ? `**Contexto adicional:**\n${contexto}\n` : ""}

Por favor, forneça:
1. Análise do problema
2. Possíveis soluções
3. Código de exemplo (se aplicável)
4. Explicação passo a passo
5. Alternativas ou melhorias`;
                break;
            }
            default:
                promptText = `Prompt ${name} não implementado ainda.`;
        }
        return {
            description: promptTemplate.description,
            messages: [
                {
                    role: "user",
                    content: {
                        type: "text",
                        text: promptText,
                    },
                },
            ],
        };
    });
}
//# sourceMappingURL=prompts.js.map