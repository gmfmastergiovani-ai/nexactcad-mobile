# M08 — Configuração de Internacionalização (i18n), Localização (l10n) e Regionalização

# CONTEXTO

Com a infraestrutura base do **NexactCAD Mobile** consolidada, esta etapa tem como objetivo implementar a arquitetura oficial de **Internacionalização (i18n)**, **Localização (l10n)** e **Regionalização**, preparando o aplicativo para utilização em diversos idiomas e regiões do mundo.

Embora a primeira versão do aplicativo seja lançada em português, toda a arquitetura deverá ser desenvolvida desde o início para suportar múltiplos idiomas sem necessidade de refatorações futuras.

A implementação deverá seguir padrões modernos, desacoplados da interface e compatíveis com a arquitetura compartilhada do ecossistema NEXACT.

Antes de iniciar qualquer alteração, inspecionar toda a estrutura existente do projeto e reutilizar qualquer implementação compatível criada anteriormente.

Não substituir soluções corretas apenas por preferência técnica.

---

# OBJETIVO PRINCIPAL

Implementar uma infraestrutura completa para:

* internacionalização;
* localização;
* regionalização;
* gerenciamento de idiomas;
* formatação regional;
* tradução futura de todos os componentes do aplicativo.

Toda a arquitetura deverá ser preparada para reutilização também pelo NexactCAD Desktop e futuros produtos do ecossistema NEXACT.

---

# ARQUITETURA

Criar uma arquitetura desacoplada contendo:

* Serviço de Internacionalização
* Gerenciador de Idiomas
* Gerenciador de Região
* Gerenciador de Traduções
* Sistema de Fallback
* Utilitários de Formatação

Nenhum componente da interface deverá conter textos fixos ("hardcoded"), exceto placeholders temporários claramente identificados.

---

# IDIOMA PADRÃO

Configurar como idioma inicial:

* Português (Brasil)

Preparar suporte para os seguintes idiomas:

* Português (Portugal)
* Inglês
* Espanhol

Criar a estrutura necessária para permitir a inclusão de novos idiomas futuramente.

Não realizar a tradução completa nesta etapa.

---

# ORGANIZAÇÃO DAS TRADUÇÕES

Criar estrutura organizada para os arquivos de tradução.

Exemplo conceitual:

```text
locales/
├── pt-BR/
├── pt-PT/
├── en/
└── es/
```

Organizar as traduções por domínio funcional.

Exemplo:

* common
* navigation
* settings
* diagnostics
* authentication
* licensing
* workspace
* commands
* layers
* properties
* cloud
* ai

Nesta etapa, criar apenas os arquivos iniciais necessários.

---

# SISTEMA DE FALLBACK

Implementar estratégia de fallback.

Fluxo sugerido:

Idioma escolhido

↓

Idioma do sistema

↓

Português (Brasil)

Garantir que a ausência de uma tradução nunca interrompa o funcionamento do aplicativo.

Registrar chaves ausentes no sistema de logs.

---

# FORMATAÇÃO REGIONAL

Preparar suporte para:

* datas;
* horários;
* números;
* moedas;
* separadores decimais;
* separadores de milhares;
* unidades de medida.

A arquitetura deverá permitir futuras adaptações automáticas conforme a região do usuário.

---

# UNIDADES DE MEDIDA

Preparar infraestrutura para suportar futuramente:

* Sistema Métrico
* Sistema Imperial

Ainda utilizar o sistema métrico como padrão.

Não implementar conversões nesta etapa.

---

# PREFERÊNCIAS DO USUÁRIO

Permitir armazenar localmente:

* idioma escolhido;
* região;
* sistema de unidades;
* preferências futuras de localização.

Persistir essas configurações entre reinicializações do aplicativo.

---

# DETECÇÃO AUTOMÁTICA

Preparar mecanismo para detectar automaticamente:

* idioma do dispositivo;
* região do dispositivo.

Caso o idioma não seja suportado, utilizar o sistema de fallback.

---

# CHAVES DE TRADUÇÃO

Padronizar as chaves.

Exemplo:

```text
common.ok
common.cancel
navigation.home
settings.theme
diagnostics.version
```

Evitar textos diretamente no código.

---

# UTILITÁRIOS

Criar utilitários para:

* tradução de textos;
* pluralização;
* interpolação de parâmetros;
* formatação regional.

Preparar arquitetura para futuras regras mais avançadas.

---

# COMPONENTES

Garantir que todos os componentes desenvolvidos a partir desta etapa utilizem obrigatoriamente o sistema de internacionalização.

---

# DOCUMENTAÇÃO

Atualizar a documentação contendo:

* arquitetura de internacionalização;
* organização dos arquivos;
* estratégia de fallback;
* convenções para criação de novas traduções;
* boas práticas para novos módulos;
* estratégia de expansão para novos idiomas.

---

# RESTRIÇÕES

Não implementar:

* tradução completa da aplicação;
* login;
* sincronização;
* viewport CAD;
* ferramentas CAD;
* IA;
* anúncios.

Esta etapa trata exclusivamente da infraestrutura de internacionalização.

---

# CRITÉRIOS DE ACEITAÇÃO

A etapa será considerada concluída quando:

1. O sistema de i18n estiver funcionando.

2. O idioma padrão estiver configurado.

3. O sistema de fallback estiver implementado.

4. A detecção automática do idioma estiver preparada.

5. A persistência das preferências estiver funcionando.

6. Os utilitários de formatação estiverem disponíveis.

7. O projeto continuar compilando normalmente.

8. Toda a documentação estiver atualizada.

9. O projeto estiver preparado para iniciar a:

**Fase 02 — Identidade NEXACT**

**M09 — Splash Screen e Inicialização da Aplicação**

---

# AO FINAL DA IMPLEMENTAÇÃO

1. Atualizar toda a documentação técnica relacionada às alterações realizadas.

2. Executar todas as validações aplicáveis:
   • lint
   • typecheck
   • build
   • testes automatizados (quando existirem)
   • testes específicos do sistema de internacionalização

3. Se todas as validações forem concluídas com sucesso:
   • criar um commit descritivo;
   • realizar o push para o repositório principal;
   • aguardar a publicação automática (quando aplicável);
   • informar o resultado do deploy e quaisquer erros encontrados.

4. Atualizar a aplicação de preview ao final da implementação, permitindo a visualização imediata da versão mais recente do produto.

5. Disponibilizar o Preview (Expo Go, Expo Web, Android Emulator, iOS Simulator ou Development Build, conforme aplicável) para validar visualmente:
   • carregamento do idioma padrão;
   • funcionamento do sistema de fallback;
   • persistência das preferências de idioma;
   • formatação regional básica;
   • troca de idioma em tempo de execução (quando implementada).

6. Apresentar um relatório objetivo contendo:
   • melhorias implementadas;
   • idiomas preparados;
   • estrutura de arquivos de tradução;
   • utilitários criados;
   • arquivos criados ou modificados;
   • como validar a internacionalização;
   • pendências encontradas (se houver);
   • confirmação de que o projeto está pronto para iniciar a **Fase 02 — Identidade NEXACT** com o **M09 — Splash Screen e Inicialização da Aplicação**.
