# M04 — Estrutura de Pastas, Organização Modular e Convenções do Projeto

# CONTEXTO

Com a arquitetura compartilhada entre Desktop e Mobile consolidada e o ambiente React Native / Expo configurado, esta etapa tem como objetivo organizar definitivamente a estrutura física do projeto **NexactCAD Mobile**.

A organização deverá priorizar escalabilidade, legibilidade, reutilização de código e facilidade de manutenção durante todo o ciclo de vida do produto.

Antes de criar, mover, renomear ou remover qualquer pasta, inspecionar cuidadosamente a estrutura existente, preservando tudo o que já estiver consistente com a arquitetura definida nos prompts anteriores.

Evitar reorganizações desnecessárias apenas por preferência estética.

---

# OBJETIVO PRINCIPAL

Consolidar uma estrutura modular, limpa e preparada para um projeto de grande porte, permitindo que centenas de funcionalidades sejam adicionadas sem perda de organização.

A estrutura deverá refletir claramente a separação entre:

* Interface
* Domínio
* Serviços
* Integrações
* Componentes reutilizáveis
* Recursos gráficos
* Configurações
* Módulos compartilhados
* Funcionalidades específicas do Mobile

---

# INSPEÇÃO INICIAL

Antes da implementação:

1. Inspecionar toda a árvore atual do projeto.

2. Identificar:

* diretórios existentes;
* redundâncias;
* nomenclaturas inconsistentes;
* pastas vazias;
* estruturas temporárias;
* arquivos obsoletos.

3. Registrar no relatório:

* estrutura encontrada;
* estrutura proposta;
* justificativa para cada alteração realizada.

---

# ORGANIZAÇÃO DO PROJETO

Consolidar uma estrutura semelhante à seguinte (adaptando-a ao estado atual do repositório):

```text
mobile/
│
├── app/
│
├── assets/
│   ├── fonts/
│   ├── icons/
│   ├── images/
│   ├── logos/
│   ├── splash/
│   └── illustrations/
│
├── components/
│   ├── common/
│   ├── layout/
│   ├── forms/
│   ├── feedback/
│   ├── navigation/
│   └── cad/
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
├── screens/
│
├── services/
│
├── shared/
│
├── storage/
│
├── styles/
│
├── tests/
│
├── theme/
│
├── types/
│
├── utils/
│
└── scripts/
```

A estrutura acima é uma referência.

Adaptá-la conforme a arquitetura consolidada no M02.

---

# FEATURES

Preparar a estrutura para organização por funcionalidades.

Criar diretórios preparados para futuras features, por exemplo:

* authentication
* licensing
* home
* workspace
* drawing
* commands
* layers
* properties
* settings
* cloud
* ai
* diagnostics

Não implementar funcionalidades.

Criar apenas a estrutura.

---

# COMPONENTES

Organizar componentes reutilizáveis em categorias claras.

Evitar componentes genéricos excessivamente grandes.

Cada componente deverá possuir responsabilidade única.

Preparar estrutura para:

* botões
* cards
* dialogs
* listas
* inputs
* loaders
* indicadores
* barras
* elementos CAD
* componentes técnicos

---

# SERVICES

Organizar serviços separados por responsabilidade.

Preparar estrutura para:

* autenticação
* licenciamento
* nuvem
* telemetria
* sincronização
* IA
* notificações
* armazenamento
* tradução de formatos

Não implementar os serviços.

---

# SHARED

Validar a integração com os módulos compartilhados definidos no M02.

Garantir que a pasta "shared" contenha apenas elementos específicos do aplicativo Mobile, enquanto os pacotes verdadeiramente compartilhados permaneçam no núcleo compartilhado do monorepo.

Evitar duplicação de código.

---

# ASSETS

Padronizar organização de recursos gráficos.

Separar claramente:

* logotipos
* ícones
* imagens
* ilustrações
* fontes
* splash
* animações futuras

Documentar convenções para inclusão de novos assets.

---

# NOMENCLATURA

Definir convenções para:

* nomes de arquivos;
* nomes de pastas;
* componentes React;
* hooks;
* serviços;
* tipos;
* interfaces;
* enums;
* constantes;
* funções utilitárias.

Adotar nomenclatura consistente em todo o projeto.

---

# IMPORTAÇÕES

Padronizar importações.

Priorizar aliases.

Evitar:

* caminhos relativos excessivamente longos;
* imports duplicados;
* dependências circulares.

---

# ARQUIVOS DE ÍNDICE

Criar arquivos de exportação (index) apenas quando realmente agregarem clareza.

Evitar cadeias excessivas de reexportação.

---

# PADRÕES DE ORGANIZAÇÃO

Garantir:

* alta coesão;
* baixo acoplamento;
* responsabilidade única;
* facilidade de localização dos arquivos;
* organização consistente entre Desktop e Mobile.

---

# DOCUMENTAÇÃO

Atualizar a documentação incluindo:

* árvore oficial de diretórios;
* finalidade de cada pasta;
* convenções de nomenclatura;
* convenções de importação;
* boas práticas para criação de novos módulos;
* fluxo recomendado para novas funcionalidades.

---

# RESTRIÇÕES

Não implementar:

* viewport;
* comandos CAD;
* desenho;
* renderização;
* login;
* IA;
* sincronização;
* anúncios;
* gestos;
* ferramentas.

Esta etapa trata exclusivamente da organização estrutural do projeto.

---

# CRITÉRIOS DE ACEITAÇÃO

A etapa será considerada concluída quando:

1. A estrutura física do projeto estiver organizada.

2. Não existirem pastas redundantes.

3. A nomenclatura estiver padronizada.

4. Os aliases permanecerem funcionando.

5. O projeto continuar compilando normalmente.

6. A documentação estiver atualizada.

7. O projeto estiver preparado para iniciar o:

**M05 — Sistema de Temas**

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

5. Disponibilizar o Preview (Expo Go, Expo Web, Android Emulator, iOS Simulator ou Development Build, conforme aplicável) para validação visual da estrutura consolidada e da navegação inicial.

6. Apresentar um relatório objetivo contendo:
   • melhorias implementadas;
   • estrutura anterior e estrutura consolidada;
   • arquivos e diretórios criados, movidos, renomeados ou removidos;
   • convenções adotadas;
   • como verificar a organização do projeto;
   • pendências encontradas (se houver);
   • confirmação de que o projeto está pronto para o próximo prompt.
