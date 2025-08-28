// Manipuladores de recursos MCP
import { ListResourcesRequestSchema, ReadResourceRequestSchema, } from "@modelcontextprotocol/sdk/types.js";
// Dados de exemplo para recursos
const exampleResources = [
    {
        id: "doc1",
        name: "Documentação da API",
        description: "Documentação completa da API do servidor MCP",
        content: "Esta é a documentação da API...\n\nEndpoints disponíveis:\n- GET /status\n- POST /calculate\n- GET /weather",
    },
    {
        id: "config1",
        name: "Configuração do Servidor",
        description: "Configurações principais do servidor",
        content: "Configurações:\n- Porta: 3000\n- Ambiente: desenvolvimento\n- Logging: habilitado",
    },
    {
        id: "help1",
        name: "Guia de Ajuda",
        description: "Guia de como usar o servidor MCP",
        content: "Como usar o servidor MCP:\n\n1. Inicie o servidor\n2. Configure os recursos\n3. Use as ferramentas disponíveis",
    },
];
export function setupResourceHandlers(server) {
    // Listar recursos disponíveis
    server.setRequestHandler(ListResourcesRequestSchema, async () => {
        const resources = exampleResources.map((resource) => ({
            uri: `mcp://exemplo/${resource.id}`,
            name: resource.name,
            description: resource.description,
            mimeType: "text/plain",
        }));
        return { resources };
    });
    // Ler conteúdo de um recurso específico
    server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
        const { uri } = request.params;
        // Extrair ID do URI
        const resourceId = uri.replace("mcp://exemplo/", "");
        const resource = exampleResources.find((r) => r.id === resourceId);
        if (!resource) {
            throw new Error(`Recurso não encontrado: ${uri}`);
        }
        return {
            contents: [
                {
                    uri,
                    mimeType: "text/plain",
                    text: resource.content,
                },
            ],
        };
    });
}
//# sourceMappingURL=resources.js.map