# Como Usar o Servidor MCP

Este documento demonstra como usar o servidor MCP criado.

## Instalação e Execução

```bash
# Instalar dependências
npm install

# Compilar o projeto
npm run build

# Executar o servidor
npm start

# Ou executar tudo de uma vez
npm run dev
```

## Recursos Disponíveis

O servidor MCP oferece três tipos de funcionalidades:

### 1. Recursos (Resources)

Recursos são dados ou documentos que o servidor pode fornecer:

- **mcp://exemplo/doc1** - Documentação da API
- **mcp://exemplo/config1** - Configuração do Servidor  
- **mcp://exemplo/help1** - Guia de Ajuda

### 2. Ferramentas (Tools)

Ferramentas são funções que podem ser executadas:

#### Calculator
Realiza operações matemáticas básicas.

**Parâmetros:**
- `operation`: "add", "subtract", "multiply", "divide"
- `a`: primeiro número
- `b`: segundo número

**Exemplo:**
```json
{
  "name": "calculator",
  "arguments": {
    "operation": "multiply",
    "a": 15,
    "b": 4
  }
}
```

#### Weather
Obtém informações meteorológicas simuladas.

**Parâmetros:**
- `location`: nome da cidade (obrigatório)
- `units`: "celsius" ou "fahrenheit" (opcional, padrão: celsius)

**Exemplo:**
```json
{
  "name": "weather",
  "arguments": {
    "location": "São Paulo",
    "units": "celsius"
  }
}
```

#### Timestamp
Retorna o timestamp atual (sem parâmetros).

**Exemplo:**
```json
{
  "name": "timestamp",
  "arguments": {}
}
```

### 3. Prompts

Prompts são templates de conversação para diferentes tarefas:

#### analisar-codigo
Analisa e revisa código fornecido.

**Parâmetros:**
- `codigo`: código a ser analisado (obrigatório)
- `linguagem`: linguagem de programação (opcional)

#### gerar-documentacao
Gera documentação para código.

**Parâmetros:**
- `codigo`: código da função/classe (obrigatório)
- `formato`: formato da documentação (opcional)

#### resolver-problema
Ajuda com problemas de programação.

**Parâmetros:**
- `problema`: descrição do problema (obrigatório)
- `contexto`: contexto adicional (opcional)

## Integração com Clientes MCP

Para usar este servidor com um cliente MCP (como Claude Desktop), você precisará:

1. Configurar o cliente para se conectar ao servidor via stdio
2. O servidor escuta na entrada padrão (stdin) e responde na saída padrão (stdout)
3. Use o transporte `stdio` para comunicação

## Estrutura do Projeto

```
mcp-server/
├── src/
│   ├── server.ts          # Arquivo principal do servidor
│   ├── types/
│   │   └── index.ts       # Definições de tipos
│   ├── handlers/
│   │   ├── resources.ts   # Manipuladores de recursos
│   │   ├── tools.ts       # Manipuladores de ferramentas
│   │   └── prompts.ts     # Manipuladores de prompts
│   └── example-usage.ts   # Exemplos de uso
├── build/                 # Código JavaScript compilado
├── package.json          # Configuração do projeto
├── tsconfig.json         # Configuração do TypeScript
└── README.md            # Documentação do projeto
```

## Personalização

Para personalizar o servidor:

1. **Adicionar novos recursos**: Edite `src/handlers/resources.ts`
2. **Adicionar novas ferramentas**: Edite `src/handlers/tools.ts`
3. **Adicionar novos prompts**: Edite `src/handlers/prompts.ts`
4. **Definir novos tipos**: Edite `src/types/index.ts`

Após fazer alterações, execute `npm run build` para recompilar.
