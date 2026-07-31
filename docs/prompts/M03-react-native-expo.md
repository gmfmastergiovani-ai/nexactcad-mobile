# M03 — Configuração e Consolidação do React Native / Expo

# CONTEXTO

Com a arquitetura compartilhada entre Desktop e Mobile definida, esta etapa tem como objetivo consolidar o ambiente de desenvolvimento do **NexactCAD Mobile**, garantindo uma base moderna, estável, escalável e preparada para o desenvolvimento de um aplicativo CAD profissional.

A configuração deverá priorizar estabilidade, desempenho, facilidade de manutenção e compatibilidade futura com Android, iOS, tablets e dispositivos dobráveis.

Antes de realizar qualquer alteração, inspecionar a configuração atual do projeto criada no M01 e a arquitetura consolidada no M02, reaproveitando tudo o que já estiver corretamente implementado.

Não substituir configurações existentes apenas por preferência técnica. Sempre preservar o que estiver consistente com a arquitetura definida.

---

# OBJETIVOS

Consolidar completamente o ambiente React Native / Expo, garantindo:

* configuração consistente do projeto;
* ambiente de desenvolvimento reproduzível;
* organização das dependências;
* configuração dos scripts;
* compatibilidade entre Desktop e Mobile;
* preparação para futuras integrações do ecossistema NEXACT.

---

# INSPEÇÃO INICIAL

Antes da implementação:

1. Verificar a versão atual do Expo.

2. Verificar a versão do React Native.

3. Verificar compatibilidade entre:

* React;
* React Native;
* Expo SDK;
* Metro;
* TypeScript;
* React Navigation;
* Zustand;
* TanStack Query.

4. Atualizar somente quando houver justificativa técnica.

5. Registrar no relatório final:

* versões utilizadas;
* dependências adicionadas;
* dependências removidas;
* dependências atualizadas;
* justificativas técnicas.

---

# CONFIGURAÇÃO DO EXPO

Consolidar a configuração do projeto utilizando o modelo recomendado oficialmente.

Configurar corretamente:

* app configuration;
* ícones provisórios;
* splash screen provisória;
* orientação inicial;
* nome da aplicação;
* slug;
* esquema de URL;
* identificadores da aplicação;
* permissões mínimas necessárias.

Preparar a configuração para futura publicação sem exigir alterações estruturais.

---

# CONFIGURAÇÃO PARA ANDROID

Preparar:

* Application ID;
* versão inicial;
* versionCode;
* permissões mínimas;
* suporte às versões Android planejadas;
* otimizações recomendadas pelo Expo.

Não adicionar permissões desnecessárias.

Permissões futuras (GPS, câmera, armazenamento etc.) deverão ser adicionadas apenas quando forem efetivamente utilizadas.

---

# PREPARAÇÃO PARA IOS

Preparar a configuração para futura publicação na App Store.

Configurar:

* Bundle Identifier;
* versão;
* suporte a tablets;
* configurações básicas recomendadas.

Não implementar funcionalidades específicas do iOS nesta etapa.

---

# METRO BUNDLER

Consolidar a configuração do Metro Bundler.

Garantir compatibilidade com:

* aliases definidos no M02;
* pacotes compartilhados;
* monorepo (caso utilizado);
* assets;
* TypeScript.

---

# TYPESCRIPT

Consolidar a configuração TypeScript do projeto Mobile.

Garantir:

* modo strict;
* aliases;
* resolução consistente;
* compatibilidade com os pacotes compartilhados;
* boa experiência no editor.

Evitar configurações redundantes.

---

# ESLINT E PRETTIER

Validar e consolidar:

* ESLint;
* Prettier;
* integração entre ambos;
* scripts automáticos;
* regras consistentes com o Desktop.

Não aplicar formatação em massa em arquivos sem necessidade.

---

# SCRIPTS DO PROJETO

Padronizar scripts para:

* desenvolvimento;
* preview;
* Android;
* iOS;
* Web (quando aplicável);
* lint;
* typecheck;
* testes;
* build;
* limpeza de cache.

Documentar claramente a finalidade de cada script.

---

# GERENCIAMENTO DE AMBIENTES

Validar o funcionamento dos ambientes:

* Development;
* Beta;
* Production.

Garantir carregamento correto das configurações específicas de cada ambiente.

---

# GERENCIAMENTO DE DEPENDÊNCIAS

Revisar todas as dependências instaladas.

Remover bibliotecas não utilizadas.

Evitar duplicidade.

Garantir compatibilidade de versões.

Documentar dependências críticas.

---

# SISTEMA DE ASSETS

Preparar a estrutura para:

* ícones;
* splash screen;
* fontes;
* imagens;
* ilustrações;
* temas futuros.

Ainda utilizar imagens provisórias.

---

# LOGS

Confirmar funcionamento do sistema de logs criado anteriormente.

Validar:

* Debug;
* Info;
* Warning;
* Error.

---

# TESTES

Garantir que o projeto execute corretamente:

* Expo Go;
* Expo Web (quando compatível);
* Emulador Android;
* Development Build (quando disponível).

Executar testes básicos de inicialização.

---

# PREVIEW

Ao final desta etapa deverá ser possível iniciar rapidamente o projeto através dos scripts oficiais e visualizar a aplicação em ambiente de desenvolvimento.

O preview deverá abrir corretamente sem erros críticos.

---

# DOCUMENTAÇÃO

Atualizar a documentação contendo:

* versões das ferramentas;
* dependências principais;
* estrutura do ambiente;
* requisitos mínimos;
* scripts disponíveis;
* procedimento de instalação;
* procedimento para execução;
* solução de problemas mais comuns.

---

# RESTRIÇÕES

Não implementar:

* viewport;
* ferramentas CAD;
* comandos;
* desenho;
* gestos;
* renderização;
* login;
* sincronização;
* anúncios;
* IA.

Esta etapa é exclusivamente destinada à consolidação do ambiente de desenvolvimento.

---

# CRITÉRIOS DE ACEITAÇÃO

A etapa será considerada concluída quando:

1. O projeto iniciar corretamente em ambiente de desenvolvimento.

2. Expo estiver configurado corretamente.

3. Android estiver preparado.

4. iOS estiver preparado.

5. Todos os scripts funcionarem.

6. TypeScript estiver validado.

7. ESLint e Prettier estiverem funcionando.

8. O preview abrir corretamente.

9. A documentação estiver atualizada.

10. O projeto estiver preparado para iniciar o:

**M04 — Estrutura de Pastas**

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

5. Disponibilizar o Preview (Expo Go, Expo Web, Android Emulator, iOS Simulator ou Development Build, conforme aplicável) para validação visual das funcionalidades implementadas.

6. Apresentar um relatório objetivo contendo:
   • melhorias implementadas;
   • arquivos criados ou modificados;
   • dependências adicionadas, removidas ou atualizadas;
   • como executar e testar a implementação;
   • pendências encontradas (se houver);
   • confirmação de que o projeto está pronto para o próximo prompt.
