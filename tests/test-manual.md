# 🧪 Guia de Teste Manual do Servidor MCP

## Método 1: Teste Básico de Inicialização

### Passo 1: Executar o servidor
```bash
npm start
```

**O que esperar**: O servidor deve iniciar e mostrar mensagens como:
```
[2024-XX-XX] Iniciando servidor MCP: mcp-server-exemplo v1.0.0
[2024-XX-XX] Handlers configurados com sucesso
[2024-XX-XX] Servidor MCP iniciado com sucesso!
[2024-XX-XX] Aguardando conexões...
```

### Passo 2: Verificar se não há erros
- ✅ Nenhuma mensagem de erro
- ✅ Processo não encerra inesperadamente
- ✅ Logs aparecem corretamente

## Método 2: Teste com Cliente MCP Real

Para testar completamente, você precisaria de um cliente MCP como:

### Opção A: Claude Desktop
1. Instalar Claude Desktop
2. Configurar o servidor no arquivo de configuração
3. Testar as funcionalidades através da interface

### Opção B: Cliente de Linha de Comando
```bash
# Exemplo de como um cliente se conectaria
echo '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"test","version":"1.0.0"}}}' | node build/server.js
```

## Método 3: Validação das Funcionalidades

### Recursos Disponíveis
- ✅ `mcp://exemplo/doc1` - Documentação da API
- ✅ `mcp://exemplo/config1` - Configuração do Servidor
- ✅ `mcp://exemplo/help1` - Guia de Ajuda

### Ferramentas Disponíveis
- ✅ `calculator` - Operações matemáticas
- ✅ `weather` - Informações meteorológicas simuladas
- ✅ `timestamp` - Data/hora atual

### Prompts Disponíveis
- ✅ `analisar-codigo` - Análise de código
- ✅ `gerar-documentacao` - Geração de documentação
- ✅ `resolver-problema` - Resolução de problemas

## Método 4: Teste de Desenvolvimento

### Verificar Compilação
```bash
npm run build
```
**Resultado esperado**: Sem erros de TypeScript

### Verificar Estrutura
```bash
ls -la build/
```
**Resultado esperado**: Arquivos .js gerados corretamente

### Verificar Dependências
```bash
npm list
```
**Resultado esperado**: Todas as dependências instaladas

## Sinais de Que Está Funcionando

### ✅ Sinais Positivos
- Servidor inicia sem erros
- Logs aparecem no stderr
- Processo permanece ativo
- Arquivos compilados existem
- Sem erros de TypeScript

### ❌ Problemas Comuns
- Erros de importação → Verificar tsconfig.json
- Servidor encerra → Verificar logs de erro
- Timeout → Verificar se porta está livre
- Tipos incorretos → Verificar definições

## Próximos Passos

1. **Integração com Cliente**: Configure um cliente MCP real
2. **Logs Detalhados**: Adicione mais logging para debug
3. **Testes Automatizados**: Implemente testes unitários
4. **Monitoramento**: Adicione métricas de performance
