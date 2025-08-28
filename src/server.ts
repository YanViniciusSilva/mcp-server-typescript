#!/usr/bin/env node

// Servidor MCP principal

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import dotenv from "dotenv";

// Importar handlers
import { setupResourceHandlers } from "./handlers/resources.js";
import { setupToolHandlers } from "./handlers/tools.js";
import { setupPromptHandlers } from "./handlers/prompts.js";

// Importar schemas do MCP
import {
  InitializeRequestSchema,
  InitializedNotificationSchema,
} from "@modelcontextprotocol/sdk/types.js";

// Importar tipos
import type { ServerConfig } from "./types/index.js";

// Carregar variáveis de ambiente
dotenv.config();

// Configuração do servidor
const serverConfig: ServerConfig = {
  name: process.env.SERVER_NAME || "mcp-server-exemplo",
  version: process.env.SERVER_VERSION || "1.0.0",
};

/**
 * Classe principal do servidor MCP
 */
class MCPServer {
  private server: Server;
  private transport: StdioServerTransport;

  constructor(config: ServerConfig) {
    // Inicializar servidor MCP com capacidades
    this.server = new Server(
      {
        name: config.name,
        version: config.version,
      },
      {
        capabilities: {
          resources: {},
          tools: {},
          prompts: {},
        },
      }
    );

    // Inicializar transporte stdio
    this.transport = new StdioServerTransport();

    // Configurar handlers
    this.setupHandlers();

    // Configurar tratamento de erros
    this.setupErrorHandling();
  }

  /**
   * Configura todos os handlers do servidor
   */
  private setupHandlers(): void {
    try {
      // Handler de inicialização (obrigatório para MCP)
      this.server.setRequestHandler(
        InitializeRequestSchema,
        async (request) => {
          console.error(
            `[${new Date().toISOString()}] Cliente conectado:`,
            request.params?.clientInfo?.name || "desconhecido"
          );

          return {
            protocolVersion: "2024-11-05",
            capabilities: {
              resources: {},
              tools: {},
              prompts: {},
            },
            serverInfo: {
              name: serverConfig.name,
              version: serverConfig.version,
            },
          };
        }
      );

      // Handler de notificação pós-inicialização
      this.server.setNotificationHandler(
        InitializedNotificationSchema,
        async () => {
          console.error(
            `[${new Date().toISOString()}] Cliente inicializado com sucesso`
          );
        }
      );

      setupResourceHandlers(this.server);
      setupToolHandlers(this.server);
      setupPromptHandlers(this.server);

      console.error(
        `[${new Date().toISOString()}] Handlers configurados com sucesso`
      );
    } catch (error) {
      console.error(
        `[${new Date().toISOString()}] Erro ao configurar handlers:`,
        error
      );
      throw error;
    }
  }

  /**
   * Configura tratamento de erros globais
   */
  private setupErrorHandling(): void {
    // Tratar erros não capturados
    process.on("uncaughtException", (error) => {
      console.error(`[${new Date().toISOString()}] Erro não capturado:`, error);
      process.exit(1);
    });

    process.on("unhandledRejection", (reason, promise) => {
      console.error(
        `[${new Date().toISOString()}] Promise rejeitada não tratada:`,
        reason
      );
      console.error("Promise:", promise);
    });

    // Tratar sinais de término
    process.on("SIGINT", () => {
      console.error(
        `[${new Date().toISOString()}] Recebido SIGINT, encerrando servidor...`
      );
      this.shutdown();
    });

    process.on("SIGTERM", () => {
      console.error(
        `[${new Date().toISOString()}] Recebido SIGTERM, encerrando servidor...`
      );
      this.shutdown();
    });
  }

  /**
   * Inicia o servidor MCP
   */
  async start(): Promise<void> {
    try {
      console.info(
        `[${new Date().toISOString()}] Iniciando servidor MCP: ${
          serverConfig.name
        } v${serverConfig.version}`
      );

      // Conectar servidor ao transporte
      await this.server.connect(this.transport);

      console.info(
        `[${new Date().toISOString()}] Servidor MCP iniciado com sucesso!`
      );
      console.info(`[${new Date().toISOString()}] Aguardando conexões...`);
    } catch (error) {
      console.error(
        `[${new Date().toISOString()}] Erro ao iniciar servidor:`,
        error
      );
      throw error;
    }
  }

  /**
   * Encerra o servidor graciosamente
   */
  private shutdown(): void {
    console.error(`[${new Date().toISOString()}] Encerrando servidor MCP...`);
    process.exit(0);
  }
}

/**
 * Função principal
 */
async function main(): Promise<void> {
  try {
    const mcpServer = new MCPServer(serverConfig);
    await mcpServer.start();
  } catch (error) {
    console.error(
      `[${new Date().toISOString()}] Falha ao iniciar servidor MCP:`,
      error
    );
    process.exit(1);
  }
}

// Executar se este arquivo for chamado diretamente
if (
  import.meta.url.includes(process.argv[1]) ||
  process.argv[1].includes("server.js")
) {
  main().catch((error) => {
    console.error(`[${new Date().toISOString()}] Erro fatal:`, error);
    process.exit(1);
  });
}
