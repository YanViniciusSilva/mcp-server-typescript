// Manipuladores de ferramentas MCP
import { ListToolsRequestSchema, CallToolRequestSchema, } from "@modelcontextprotocol/sdk/types.js";
export function setupToolHandlers(server) {
    // Listar ferramentas disponíveis
    server.setRequestHandler(ListToolsRequestSchema, async () => {
        const tools = [
            {
                name: "calculator",
                description: "Realiza operações matemáticas básicas",
                inputSchema: {
                    type: "object",
                    properties: {
                        operation: {
                            type: "string",
                            enum: ["add", "subtract", "multiply", "divide"],
                            description: "Operação matemática a ser realizada",
                        },
                        a: {
                            type: "number",
                            description: "Primeiro número",
                        },
                        b: {
                            type: "number",
                            description: "Segundo número",
                        },
                    },
                    required: ["operation", "a", "b"],
                },
            },
            {
                name: "weather",
                description: "Obtém informações meteorológicas simuladas para uma localização",
                inputSchema: {
                    type: "object",
                    properties: {
                        location: {
                            type: "string",
                            description: "Nome da cidade ou localização",
                        },
                        units: {
                            type: "string",
                            enum: ["celsius", "fahrenheit"],
                            description: "Unidade de temperatura (padrão: celsius)",
                        },
                    },
                    required: ["location"],
                },
            },
            {
                name: "timestamp",
                description: "Retorna o timestamp atual",
                inputSchema: {
                    type: "object",
                    properties: {},
                    additionalProperties: false,
                },
            },
        ];
        return { tools };
    });
    // Executar ferramenta específica
    server.setRequestHandler(CallToolRequestSchema, async (request) => {
        const { name, arguments: args } = request.params;
        try {
            switch (name) {
                case "calculator": {
                    const { operation, a, b } = args;
                    let result;
                    switch (operation) {
                        case "add":
                            result = a + b;
                            break;
                        case "subtract":
                            result = a - b;
                            break;
                        case "multiply":
                            result = a * b;
                            break;
                        case "divide":
                            if (b === 0) {
                                throw new Error("Divisão por zero não é permitida");
                            }
                            result = a / b;
                            break;
                        default:
                            throw new Error(`Operação desconhecida: ${operation}`);
                    }
                    return {
                        content: [
                            {
                                type: "text",
                                text: `Resultado: ${a} ${operation} ${b} = ${result}`,
                            },
                        ],
                    };
                }
                case "weather": {
                    const { location, units = "celsius" } = args;
                    // Simulação de dados meteorológicos
                    const temp = units === "celsius"
                        ? Math.round(Math.random() * 30 + 5)
                        : Math.round(Math.random() * 54 + 41);
                    const conditions = [
                        "ensolarado",
                        "nublado",
                        "chuvoso",
                        "parcialmente nublado",
                    ];
                    const condition = conditions[Math.floor(Math.random() * conditions.length)];
                    const symbol = units === "celsius" ? "°C" : "°F";
                    return {
                        content: [
                            {
                                type: "text",
                                text: `Tempo em ${location}:\nTemperatura: ${temp}${symbol}\nCondições: ${condition}\nUmidade: ${Math.round(Math.random() * 40 + 40)}%`,
                            },
                        ],
                    };
                }
                case "timestamp": {
                    const now = new Date();
                    return {
                        content: [
                            {
                                type: "text",
                                text: `Timestamp atual:\nData/Hora: ${now.toLocaleString("pt-BR")}\nISO: ${now.toISOString()}\nUnix: ${Math.floor(now.getTime() / 1000)}`,
                            },
                        ],
                    };
                }
                default:
                    throw new Error(`Ferramenta desconhecida: ${name}`);
            }
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Erro desconhecido";
            return {
                content: [
                    {
                        type: "text",
                        text: `Erro ao executar ferramenta ${name}: ${errorMessage}`,
                    },
                ],
                isError: true,
            };
        }
    });
}
//# sourceMappingURL=tools.js.map