# M05 — Sistema de Temas, Design Tokens e Identidade Visual

# CONTEXTO

Com a arquitetura do projeto consolidada, esta etapa tem como objetivo criar o sistema oficial de temas do **NexactCAD Mobile**, alinhado à identidade visual do ecossistema NEXACT e preparado para futuras personalizações.

O sistema deverá ser construído utilizando **Design Tokens**, permitindo que toda a aparência do aplicativo seja controlada por configurações centralizadas, sem dependência direta de valores fixos espalhados pelo código.

Antes de iniciar a implementação, inspecionar a estrutura criada nos prompts anteriores e reaproveitar qualquer configuração já existente que esteja consistente com esta arquitetura.

---

# OBJETIVO PRINCIPAL

Desenvolver um sistema completo de temas capaz de controlar de forma centralizada:

* cores;
* tipografia;
* espaçamentos;
* dimensões;
* bordas;
* elevações;
* sombras;
* animações;
* estados visuais;
* componentes reutilizáveis.

Todo o aplicativo deverá consumir estes tokens, evitando valores fixos ("hardcoded").

---

# IDENTIDADE VISUAL

Adotar como base a identidade oficial da NEXACT.

Preparar estrutura para:

* cores institucionais;
* cores do NexactCAD;
* cores semânticas;
* identidade consistente entre Desktop e Mobile.

Não alterar a identidade visual oficial já aprovada.

---

# TEMAS

Implementar suporte para:

* Light
* Dark
* System (acompanhar o sistema operacional)

Preparar arquitetura para permitir futuramente temas personalizados criados pelo usuário.

---

# DESIGN TOKENS

Criar um sistema centralizado contendo, no mínimo:

## Cores

* Primary
* Secondary
* Accent
* Background
* Surface
* Card
* Border
* Divider
* Text Primary
* Text Secondary
* Disabled
* Success
* Warning
* Error
* Info

---

## Tipografia

Preparar tokens para:

* família de fontes;
* tamanho;
* peso;
* altura de linha;
* espaçamento entre letras.

Não definir fontes proprietárias nesta etapa.

---

## Espaçamentos

Criar escala padronizada.

Exemplo conceitual:

* XS
* SM
* MD
* LG
* XL
* XXL

Todos os componentes deverão utilizar esta escala.

---

## Raios de borda

Criar escala padronizada.

Exemplo:

* Small
* Medium
* Large
* Extra Large
* Pill

---

## Elevação

Criar níveis padronizados.

Exemplo:

* Level 0
* Level 1
* Level 2
* Level 3
* Floating

---

## Opacidade

Padronizar níveis utilizados em:

* overlays;
* componentes desabilitados;
* destaques;
* estados temporários.

---

# COMPONENTES TEMATIZADOS

Preparar infraestrutura para que todos os componentes futuros utilizem automaticamente o tema.

Exemplos:

* Button
* Card
* Input
* Dialog
* Snackbar
* Tooltip
* Toolbar
* Bottom Bar
* Floating Button

Ainda não implementar esses componentes.

Criar apenas a infraestrutura para consumo dos tokens.

---

# ÍCONES

Preparar estrutura para gerenciamento de ícones.

Definir estratégia para:

* ícones padrão;
* ícones CAD;
* ícones personalizados da NEXACT.

Não desenhar novos ícones nesta etapa.

---

# ANIMAÇÕES

Criar parâmetros globais para:

* duração;
* curvas;
* velocidade;
* transições.

Preparar integração futura com animações do React Native.

---

# ADAPTAÇÃO AUTOMÁTICA

Garantir que a troca entre Light, Dark e System ocorra automaticamente, sem necessidade de reiniciar a aplicação.

---

# CONFIGURAÇÕES DO USUÁRIO

Preparar estrutura para armazenar:

* tema escolhido;
* preferência do sistema;
* personalizações futuras.

Persistir a configuração localmente.

---

# ACESSIBILIDADE

Preparar o sistema para suportar futuramente:

* alto contraste;
* fontes ampliadas;
* redução de animações;
* melhorias de acessibilidade.

Não implementar todos os recursos nesta etapa.

Criar apenas a estrutura necessária.

---

# RESPONSIVIDADE

Garantir que os tokens sejam compatíveis com:

* celulares;
* tablets;
* dispositivos dobráveis.

Evitar dimensões fixas sempre que possível.

---

# DOCUMENTAÇÃO

Atualizar a documentação contendo:

* arquitetura do sistema de temas;
* organização dos tokens;
* convenções para criação de novos tokens;
* fluxo de utilização pelos componentes;
* estratégia para temas personalizados.

---

# RESTRIÇÕES

Não implementar:

* telas finais;
* ferramentas CAD;
* viewport;
* comandos;
* IA;
* login;
* sincronização.

Esta etapa destina-se exclusivamente ao sistema visual.

---

# CRITÉRIOS DE ACEITAÇÃO

A etapa será considerada concluída quando:

1. O sistema de Design Tokens estiver implementado.

2. Light Theme estiver funcional.

3. Dark Theme estiver funcional.

4. Theme System estiver funcionando.

5. As configurações puderem ser persistidas.

6. A documentação estiver atualizada.

7. O projeto estiver preparado para iniciar o:

**M06 — Navegação Principal**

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
   • alternância entre Light, Dark e System;
   • aplicação correta dos Design Tokens;
   • persistência do tema selecionado;
   • consistência visual entre os componentes base.

6. Apresentar um relatório objetivo contendo:
   • melhorias implementadas;
   • tokens criados;
   • arquivos criados ou modificados;
   • arquitetura do sistema de temas;
   • como validar a troca de temas;
   • pendências encontradas (se houver);
   • confirmação de que o projeto está pronto para o próximo prompt.
