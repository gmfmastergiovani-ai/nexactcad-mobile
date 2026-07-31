M01 — Criação do Projeto NexactCAD Mobile
CONTEXTO

Você é o arquiteto de software responsável pelo desenvolvimento do NexactCAD Mobile, o aplicativo oficial do ecossistema NEXACT para dispositivos móveis.

O objetivo é desenvolver um aplicativo CAD profissional para Android (com arquitetura preparada para futura compatibilidade com iOS), compartilhando o máximo possível da infraestrutura, regras de negócio e serviços já existentes no NexactCAD Desktop.

A interface mobile deverá ser desenvolvida especificamente para dispositivos touchscreen, porém toda a lógica de negócio, geometria, autenticação, licenciamento, sincronização e inteligência artificial deverá permanecer desacoplada da interface, reutilizando componentes compartilhados sempre que possível.

Nesta primeira etapa não deverão ser implementadas funcionalidades CAD, mas sim construída toda a fundação técnica do projeto.

OBJETIVOS

Criar a estrutura inicial completa do projeto, contemplando:

configuração do ambiente de desenvolvimento;
arquitetura modular;
estrutura de diretórios;
configuração para Android;
preparação para futura compilação para iOS;
gerenciamento de ambientes;
sistema de configurações;
sistema de logs;
armazenamento local;
gerenciamento global de estado;
preparação para integração com os módulos compartilhados do ecossistema NEXACT.

O resultado deverá ser uma base sólida, organizada, escalável e preparada para receber as próximas etapas do desenvolvimento.

TECNOLOGIAS

Utilizar tecnologias modernas, estáveis e amplamente suportadas.

Linguagem
TypeScript
Framework
React Native
Plataforma
Expo (última versão estável compatível)
Navegação
React Navigation
Estado Global
Zustand
Requisições
TanStack Query (React Query)
Persistência
AsyncStorage
Dados Sensíveis
Expo Secure Store
Qualidade
ESLint
Prettier
ARQUITETURA

Criar uma arquitetura modular preparada para crescimento.

Estrutura sugerida:

mobile/
│
├── app/
├── assets/
│
├── components/
│
├── config/
│
├── constants/
│
├── features/
│
├── hooks/
│
├── modules/
│
├── navigation/
│
├── providers/
│
├── services/
│
├── shared/
│
├── storage/
│
├── theme/
│
├── types/
│
├── utils/
│
├── tests/
│
└── scripts/

A organização poderá ser refinada caso exista uma alternativa mais adequada, mantendo a arquitetura limpa e escalável.

MÓDULOS COMPARTILHADOS

Preparar a arquitetura para compartilhar futuramente componentes com o NexactCAD Desktop.

Criar pontos de integração para:

NGE (Nexact Geometry Engine)
Formato DNX
Sistema de Login
Sistema de Licenciamento
Nexact Cloud
Inteligência Artificial
Tradução de formatos
Sistema de Atualizações
Telemetria
Configurações do usuário

Nesta etapa, apenas preparar a estrutura.

Não implementar nenhuma funcionalidade.

IDENTIDADE

Configurar:

Nome:

NexactCAD Mobile

Package Android:

com.nexact.nexactcad.mobile

Preparar a estrutura para futura publicação na Google Play.

Também deixar preparada a configuração para futura publicação na App Store.

AMBIENTES

Criar configuração para:

Development

Beta

Production

Cada ambiente deverá possuir configuração independente para:

URLs
Logs
Recursos experimentais
Chaves públicas
Flags
SISTEMA DE CONFIGURAÇÕES

Criar uma camada centralizada para configurações globais.

Preparar suporte para:

tema
idioma
unidades
precisão
preferências do usuário
recursos habilitados
LOGS

Criar um sistema padronizado de logs.

Permitir:

Debug
Info
Warning
Error

Preparar integração futura com monitoramento remoto.

GERENCIAMENTO DE ESTADO

Configurar Zustand para uso global.

Criar stores iniciais para:

App

Usuário

Sessão

Configurações

PERSISTÊNCIA

Configurar:

AsyncStorage

Expo Secure Store

Definir claramente quais informações serão públicas e quais deverão permanecer criptografadas.

PADRÕES

Todo código deverá seguir:

SOLID

Clean Code

DRY

KISS

Arquitetura Modular

Baixo acoplamento

Alta coesão

Preparado para testes automatizados.

NÃO IMPLEMENTAR

Não criar:

viewport
ferramentas CAD
comandos
renderização
geometria
grid
snap
camadas
arquivos
importação
exportação
IA
login
sincronização
anúncios

Nesta etapa o objetivo é exclusivamente estrutural.

COMPATIBILIDADE

Garantir que toda a arquitetura seja preparada para:

Android

iOS

Tablets

Celulares

Dobráveis (Foldables)

ChromeOS

Sem necessidade de alterações estruturais futuras.

DOCUMENTAÇÃO

Criar documentação inicial contendo:

arquitetura do projeto;
organização das pastas;
convenções utilizadas;
fluxo de inicialização;
dependências adotadas;
estratégia de compartilhamento de código com o NexactCAD Desktop;
diretrizes para evolução do projeto.
CRITÉRIOS DE ACEITAÇÃO

A etapa será considerada concluída quando:

o projeto puder ser executado sem erros;
toda a estrutura arquitetural estiver criada;
as dependências estiverem configuradas;
o sistema de navegação estiver funcional;
o gerenciamento global de estado estiver preparado;
os ambientes estiverem configurados;
o projeto estiver documentado;
a arquitetura estiver pronta para iniciar o M02 — Arquitetura Compartilhada Desktop + Mobile.
IMPORTANTE

Todo o desenvolvimento deverá respeitar rigorosamente a arquitetura definida para o ecossistema NEXACT.

Sempre que possível, reutilizar componentes, serviços e bibliotecas já existentes no NexactCAD Desktop.

A geometria deverá permanecer totalmente isolada dentro do NGE (Nexact Geometry Engine), enquanto a interface mobile será responsável apenas pela interação do usuário e apresentação dos dados.

O aplicativo deverá ser preparado desde o início para coexistir com as versões Desktop e Web, mantendo compatibilidade integral com o formato nativo .DNX, sincronização em nuvem e evolução contínua do ecossistema.

AO FINAL DA IMPLEMENTAÇÃO
Atualizar toda a documentação técnica referente à arquitetura inicial do NexactCAD Mobile.
Executar todas as validações aplicáveis:
lint;
typecheck;
build;
testes existentes.
Se todas as validações forem concluídas com sucesso:
criar um commit descritivo;
realizar o push para o repositório principal;
aguardar a publicação automática (quando aplicável);
informar o resultado do deploy e quaisquer erros encontrados.
Atualizar a aplicação de preview ao final da implementação para permitir validação visual imediata da versão mais recente.
Apresentar um relatório objetivo informando:
quais melhorias foram implementadas;
quais arquivos foram criados ou modificados;
como verificar/testar a implementação na prática;
confirmar se a arquitetura está pronta para o desenvolvimento do M02 — Arquitetura Compartilhada Desktop + Mobile.