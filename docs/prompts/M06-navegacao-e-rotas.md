# M06 — Sistema de Navegação Principal, Fluxo de Telas e Arquitetura de Rotas

# CONTEXTO

Com a arquitetura do projeto consolidada e o sistema de temas implementado, esta etapa tem como objetivo desenvolver a arquitetura oficial de navegação do **NexactCAD Mobile**.

A navegação deverá ser moderna, modular, escalável e preparada para centenas de telas futuras, preservando uma experiência fluida tanto em celulares quanto em tablets.

Antes de iniciar qualquer implementação, inspecionar cuidadosamente a estrutura existente do projeto, reaproveitando toda configuração compatível criada nos prompts anteriores.

Não substituir estruturas já corretas apenas por preferência técnica.

---

# OBJETIVO PRINCIPAL

Implementar um sistema completo de navegação que permita:

* organização modular das rotas;
* separação entre áreas públicas e privadas;
* suporte à autenticação futura;
* suporte ao licenciamento;
* integração com recursos premium;
* navegação desacoplada das funcionalidades CAD.

O sistema deverá permanecer simples nesta fase, porém preparado para toda a evolução futura do aplicativo.

---

# BIBLIOTECA DE NAVEGAÇÃO

Consolidar a utilização do **React Navigation**, utilizando sua arquitetura oficial.

Preparar corretamente:

* Navigation Container;
* Root Navigator;
* Stack Navigators;
* Group Navigators;
* Nested Navigators;
* Deep Linking (estrutura inicial).

---

# ARQUITETURA DE ROTAS

Organizar as rotas em módulos.

Estrutura conceitual:

```text
navigation/
│
├── RootNavigator
├── PublicNavigator
├── PrivateNavigator
├── AuthNavigator
├── WorkspaceNavigator
├── SettingsNavigator
├── DiagnosticsNavigator
└── index
```

A estrutura poderá ser refinada conforme a organização real do projeto.

---

# FLUXO GERAL

Preparar a navegação para o seguinte fluxo futuro:

Splash

↓

Inicialização

↓

Verificação do ambiente

↓

Verificação da licença

↓

Verificação da autenticação

↓

Home

↓

Workspace CAD

↓

Ferramentas

↓

Configurações

↓

Diagnóstico

Nesta etapa, apenas criar a estrutura.

Não implementar as regras de autenticação ou licenciamento.

---

# TELA INICIAL PROVISÓRIA

Criar uma tela inicial técnica contendo informações úteis para desenvolvimento.

Exibir, por exemplo:

* Nome do aplicativo
* Versão
* Ambiente atual
* Plataforma
* Estado do tema
* Estado da navegação
* Status dos módulos compartilhados

Esta tela será substituída posteriormente.

---

# NAVEGAÇÃO MODULAR

Preparar estrutura para futuras áreas:

* Login
* Cadastro
* Recuperação de senha
* Workspace CAD
* Configurações
* IA
* Cloud
* Licenciamento
* Atualizações
* Diagnóstico
* Sobre

Não implementar essas telas.

Criar apenas placeholders quando necessário.

---

# GERENCIAMENTO DE ROTAS

Padronizar:

* nomes das rotas;
* constantes;
* tipagem TypeScript;
* parâmetros;
* navegação segura;
* validação de parâmetros.

Evitar strings soltas espalhadas pelo projeto.

---

# TIPAGEM

Criar tipagem completa para:

* Root Stack
* Auth Stack
* Workspace Stack
* Configurações
* Rotas futuras

Utilizar TypeScript em modo estrito.

Evitar qualquer utilização de "any".

---

# PLACEHOLDERS

As telas ainda não implementadas deverão possuir placeholders padronizados contendo:

* nome da funcionalidade;
* status "Em desenvolvimento";
* identificação da rota.

---

# DEEP LINKING

Preparar a infraestrutura para Deep Linking.

Ainda não configurar URLs reais.

Criar apenas a arquitetura necessária.

---

# TRATAMENTO DE ERROS

Implementar tratamento para:

* rota inexistente;
* parâmetros inválidos;
* falhas inesperadas na navegação.

Registrar os erros através do sistema de logs.

---

# PERFORMANCE

Garantir:

* carregamento eficiente;
* lazy loading quando apropriado;
* baixo acoplamento entre módulos;
* preparação para code splitting futuro.

---

# RESPONSIVIDADE

Preparar a navegação para:

* celulares;
* tablets;
* dispositivos dobráveis.

A estrutura deverá permitir futuras adaptações de layout sem necessidade de reescrever a navegação.

---

# DOCUMENTAÇÃO

Atualizar a documentação contendo:

* arquitetura de navegação;
* fluxo de inicialização;
* estrutura dos navegadores;
* convenções para criação de novas rotas;
* tipagem utilizada;
* estratégia para futuras áreas autenticadas.

---

# RESTRIÇÕES

Não implementar:

* login;
* licenciamento;
* IA;
* sincronização;
* viewport CAD;
* ferramentas;
* comandos;
* desenho;
* anúncios.

Esta etapa trata exclusivamente da arquitetura de navegação.

---

# CRITÉRIOS DE ACEITAÇÃO

A etapa será considerada concluída quando:

1. O Navigation Container estiver configurado.

2. O Root Navigator estiver funcional.

3. A navegação modular estiver organizada.

4. As rotas estiverem tipadas.

5. A tela inicial técnica estiver funcionando.

6. Placeholders estiverem disponíveis para as áreas futuras.

7. O projeto continuar compilando normalmente.

8. A documentação estiver atualizada.

9. O projeto estiver preparado para iniciar o:

**M07 — Sistema de Logs, Diagnóstico e Monitoramento**

---

# AO FINAL DA IMPLEMENTAÇÃO

1. Atualizar toda a documentação técnica relacionada às alterações realizadas.

2. Executar todas as validações aplicáveis:
   • lint
   • typecheck
   • build
   • testes automatizados (quando existirem)

3. Se todas as validações forem concluídas com sucesso:
   • criar um commit descritivo;
   • realizar o push para o repositório principal;
   • aguardar a publicação automática (quando aplicável);
   • informar o resultado do deploy e quaisquer erros encontrados.

4. Atualizar a aplicação de preview ao final da implementação, permitindo a visualização imediata da versão mais recente do produto.

5. Disponibilizar o Preview (Expo Go, Expo Web, Android Emulator, iOS Simulator ou Development Build, conforme aplicável) para validar visualmente:
   • fluxo de navegação;
   • funcionamento das rotas;
   • tela inicial técnica;
   • placeholders das telas futuras;
   • tratamento de rotas inválidas.

6. Apresentar um relatório objetivo contendo:
   • melhorias implementadas;
   • navegadores criados;
   • rotas configuradas;
   • arquivos criados ou modificados;
   • como validar a navegação;
   • pendências encontradas (se houver);
   • confirmação de que o projeto está pronto para o próximo prompt.
