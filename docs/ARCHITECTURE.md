# Arquitetura inicial — M01

## Princípios

O aplicativo usa TypeScript estrito, arquitetura modular e dependências orientadas para dentro. A
UI mobile conhece casos de uso e contratos, mas motores e serviços compartilhados não conhecem
React Native. Isso preserva baixo acoplamento, alta coesão e permite compartilhar código com
Desktop e Web.

Nenhuma geometria, serialização DNX ou regra CAD deve ser implementada em `components`, `features`
ou `navigation`. Toda geometria permanecerá no NGE.

## Organização

```text
src/
├── app/          composição e ciclo de vida
├── components/   componentes visuais reutilizáveis
├── config/       ambientes e configuração de runtime
├── constants/    constantes estáveis
├── features/     módulos verticais de experiência
├── hooks/        hooks transversais
├── modules/      contratos/adapters do ecossistema NEXACT
├── navigation/   rotas e navegação tipada
├── providers/    providers de infraestrutura
├── services/     rede, logs e serviços da plataforma
├── shared/       infraestrutura agnóstica de domínio
├── storage/      persistência pública e segura
├── theme/        tokens visuais
├── types/        tipos compartilhados
└── utils/        funções puras genéricas
```

`assets/`, `scripts/` e `tests/` ficam na raiz para recursos estáticos, automação e testes de
integração futuros. Testes unitários permanecem próximos ao código.

## Fluxo de inicialização

1. `index.ts` registra o componente raiz com Expo.
2. `AppProviders` instala Safe Area e TanStack Query.
3. `useAppBootstrap` restaura a sessão criptografada.
4. O app muda de `starting` para `ready` (ou `error`).
5. `RootNavigator` apresenta a navegação tipada.
6. Stores persistentes são hidratadas sob demanda pelo Zustand.

O registro de módulos compartilhados será composto antes do passo 3 quando as implementações
forem introduzidas no M02.

## Estado e dados

| Store         | Responsabilidade                                 | Persistência |
| ------------- | ------------------------------------------------ | ------------ |
| App           | ciclo de vida e falha de bootstrap               | memória      |
| Usuário       | perfil não sensível                              | AsyncStorage |
| Sessão        | estado autenticado; tokens                       | Secure Store |
| Configurações | tema, idioma, unidade, precisão e flags pessoais | AsyncStorage |

AsyncStorage aceita somente preferências e dados não confidenciais. Tokens, credenciais,
licenças privadas e demais segredos devem usar Secure Store. O estado de servidor pertence ao
TanStack Query, evitando duplicação em stores globais.

Secure Store é utilizado apenas quando a plataforma oferece armazenamento criptografado nativo.
Na Web, a restauração retorna uma sessão anônima e nenhum token é gravado em storage inseguro.

## Ambientes e builds

`app.config.ts` e a camada de runtime derivam a configuração única de `config/environments.json`.
Development, Beta e Production possuem URLs, logs, recursos experimentais, chave pública e flags independentes.
`eas.json` define perfis para builds internos e de loja. Android usa
`com.nexact.nexactcad.mobile`; iOS está preparado com o mesmo identificador.

Valores atuais de endpoint e chave são placeholders explícitos e devem ser substituídos pelos
valores oficiais antes de conectar serviços.

## Logs

`logger` padroniza Debug, Info, Warning e Error, filtra por ambiente e aceita um
`RemoteLogTransport`. O transporte remoto será injetado sem alterar consumidores. Nunca inclua
tokens, documentos ou dados pessoais no contexto de log.

## Compartilhamento Desktop + Mobile

O diretório `src/modules` estabelece uma porta independente da plataforma:

```text
UI Mobile → contratos/casos de uso → packages NEXACT compartilhados
                                     ├── NGE
                                     ├── DNX
                                     ├── identidade/licenciamento
                                     ├── Cloud/IA/tradução
                                     └── updates/telemetria/configurações
```

No M02, os contratos devem migrar para pacotes de workspace (por exemplo,
`@nexact/core`, `@nexact/nge-contracts` e `@nexact/dnx`) consumidos por Desktop, Mobile e Web.
Adapters nativos ficam no app; regras puras permanecem nos pacotes. Dependências específicas de
Expo jamais entram no core.

## Convenções

- Pastas e arquivos em `kebab-case`; componentes e tipos em `PascalCase`.
- Hooks começam com `use`; stores terminam em `.store.ts`.
- Imports internos usam `@/`; APIs públicas de uma camada usam `index.ts`.
- Componentes não acessam AsyncStorage/Secure Store diretamente.
- Erros são normalizados nas fronteiras; dados externos devem ser validados.
- Novas regras precisam de testes unitários; adapters precisam de testes de contrato.
- Layouts devem evitar dimensões de tela fixas e respeitar safe areas, orientação e input touch.

## Evolução

1. M02: criar workspace compartilhado e implementar adapters de composição.
2. Introduzir schemas versionados para DNX e migração de configurações.
3. Adicionar identidade/licenciamento sem expor tokens à UI.
4. Configurar telemetria com consentimento, redaction e fila offline.
5. Adicionar testes de integração, E2E por dispositivo e matriz CI Android/iOS/Web.

Esta estrutura está pronta para o M02 sem alterações estruturais: a próxima etapa deve preencher
os contratos existentes, não transferir responsabilidades para a UI.
