# M02 — Arquitetura Compartilhada entre NexactCAD Desktop e NexactCAD Mobile

# CONTEXTO

Você é o arquiteto de software responsável pela evolução do ecossistema NexactCAD.

O projeto base do **NexactCAD Mobile** foi criado no prompt anterior. Nesta etapa, deverá ser definida e implementada a arquitetura de compartilhamento de código entre:

* NexactCAD Desktop;
* NexactCAD Mobile;
* futuros clientes Web;
* futuros utilitários do ecossistema, como o Nexact Converter;
* módulos internos e serviços reutilizáveis da plataforma NEXACT.

O objetivo principal é evitar a criação de duas bases independentes com regras de negócio duplicadas.

A interface, os componentes visuais, a navegação e os controles de interação poderão ser específicos para cada plataforma. Entretanto, toda lógica que não dependa diretamente da interface deverá ser centralizada em módulos compartilhados.

Esta etapa deverá preservar integralmente o funcionamento atual do NexactCAD Desktop.

Não realizar grandes refatorações sem necessidade comprovada.

Antes de modificar qualquer estrutura existente, inspecionar o repositório completo, compreender a arquitetura atual e propor uma migração incremental, segura e reversível.

---

# OBJETIVO PRINCIPAL

Criar uma arquitetura compartilhada que permita reutilizar, entre Desktop e Mobile:

* tipos;
* contratos;
* modelos de domínio;
* entidades geométricas;
* operações matemáticas;
* regras de negócio;
* comandos independentes de interface;
* serialização e desserialização;
* estrutura do formato nativo DNX;
* validações;
* configurações compartilhadas;
* autenticação;
* licenciamento;
* integração com nuvem;
* telemetria;
* tradução de formatos;
* serviços de inteligência artificial;
* utilitários gerais.

A arquitetura deverá impedir que componentes mobile importem diretamente arquivos internos da interface Desktop ou vice-versa.

---

# INSPEÇÃO INICIAL OBRIGATÓRIA

Antes de implementar:

1. Inspecionar toda a estrutura atual do repositório.

2. Identificar:

   * localização do NexactCAD Desktop;
   * localização do NexactCAD Mobile;
   * organização atual do NGE;
   * módulos de geometria existentes;
   * serviços reutilizáveis;
   * dependências exclusivas do Electron;
   * dependências exclusivas do React Native;
   * código compartilhável atualmente acoplado à interface;
   * código que não deve ser compartilhado;
   * riscos de regressão.

3. Verificar se o projeto utiliza:

   * monorepo;
   * workspaces;
   * pacotes internos;
   * aliases de importação;
   * bibliotecas locais;
   * scripts centralizados.

4. Se já existir uma arquitetura equivalente, não duplicá-la. Refinar e documentar a estrutura atual.

5. Registrar no relatório final:

   * o que já existia;
   * o que foi reaproveitado;
   * o que precisou ser criado;
   * o que permanece exclusivo de cada plataforma.

---

# ESTRATÉGIA DE MONOREPO

Adotar ou consolidar uma estrutura de monorepo, desde que seja compatível com o repositório existente.

Estrutura conceitual sugerida:

```text
/
├── apps/
│   ├── desktop/
│   ├── mobile/
│   └── web/
│
├── packages/
│   ├── core/
│   ├── geometry/
│   ├── commands/
│   ├── dnx/
│   ├── translators/
│   ├── auth/
│   ├── licensing/
│   ├── cloud/
│   ├── ai/
│   ├── telemetry/
│   ├── config/
│   ├── types/
│   ├── utils/
│   └── testing/
│
├── tooling/
│   ├── eslint/
│   ├── typescript/
│   ├── testing/
│   └── scripts/
│
└── docs/
```

Essa estrutura é apenas uma referência.

Adaptá-la à arquitetura real do repositório, evitando migrações desnecessariamente grandes.

Se a nomenclatura atual já estiver consolidada, preservar os nomes existentes sempre que possível.

---

# SEPARAÇÃO DE RESPONSABILIDADES

## 1. Camada compartilhada

A camada compartilhada não poderá depender diretamente de:

* React;
* React Native;
* Electron;
* DOM;
* Canvas específico do navegador;
* APIs nativas do Android;
* APIs nativas do iOS;
* sistema de arquivos específico do Electron;
* componentes visuais;
* bibliotecas de navegação;
* gestos;
* mouse;
* teclado;
* touchscreen.

Ela deverá conter apenas lógica independente de plataforma.

---

## 2. Camada Desktop

A camada Desktop poderá conter:

* Electron;
* integração com sistema operacional;
* janelas;
* menus;
* atalhos de teclado;
* mouse;
* sistema de arquivos local;
* impressão;
* atualizações automáticas;
* preview Desktop;
* integrações exclusivas do Windows.

---

## 3. Camada Mobile

A camada Mobile poderá conter:

* React Native;
* Expo;
* gestos;
* touchscreen;
* teclado virtual;
* armazenamento mobile;
* câmera;
* GPS;
* sensores;
* notificações;
* compartilhamento nativo;
* permissões Android e iOS;
* preview Android e iOS.

---

## 4. Adaptadores de plataforma

Criar contratos e adaptadores para recursos dependentes de plataforma.

Exemplos:

```ts
export interface FileSystemAdapter {
  readFile(path: string): Promise<Uint8Array>;
  writeFile(path: string, data: Uint8Array): Promise<void>;
  exists(path: string): Promise<boolean>;
}
```

```ts
export interface SecureStorageAdapter {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
  remove(key: string): Promise<void>;
}
```

```ts
export interface PlatformLoggerAdapter {
  debug(message: string, context?: unknown): void;
  info(message: string, context?: unknown): void;
  warn(message: string, context?: unknown): void;
  error(message: string, error?: unknown): void;
}
```

Criar apenas os contratos realmente necessários nesta etapa.

Não antecipar dezenas de abstrações sem uso concreto.

---

# NEXACT GEOMETRY ENGINE — NGE

O NGE deverá permanecer como núcleo independente de plataforma.

Verificar se o NGE atual está desacoplado da interface.

Caso existam dependências visuais ou específicas do Desktop:

1. identificá-las;
2. documentá-las;
3. separar gradualmente essas dependências;
4. preservar o comportamento atual;
5. criar contratos para comunicação com renderizadores específicos.

O NGE deverá ser preparado para atender:

* Desktop;
* Android;
* iOS;
* Web;
* Nexact Converter;
* futuros módulos especializados.

Não reescrever o NGE nesta etapa.

Não alterar algoritmos geométricos já validados sem necessidade.

---

# FORMATO NATIVO DNX

O formato **DNX** continuará sendo o único formato nativo de trabalho do NexactCAD.

Criar ou consolidar um pacote compartilhado responsável por:

* tipos do documento DNX;
* versão do schema;
* metadados;
* entidades;
* camadas;
* propriedades;
* unidades;
* configurações;
* serialização;
* desserialização;
* validação;
* migração entre versões;
* tratamento de incompatibilidades.

O DNX não poderá depender da interface Desktop ou Mobile.

A extensão deverá continuar sendo:

```text
.DNX
```

Não implementar importação ou exportação DXF neste momento.

Não implementar DWG nesta etapa.

---

# TRADUÇÃO DE FORMATOS

Preservar a arquitetura definida para o ecossistema NexactCAD:

* o DNX é o único formato nativo;
* formatos externos devem passar por providers;
* providers devem converter entre o formato externo e o modelo geométrico interno;
* não criar conversões diretas de formato para formato;
* DXF terá prioridade futura;
* DWG será tratado futuramente pelo Compatibility Pack;
* o Nexact Converter reutilizará o mesmo mecanismo.

Criar apenas os contratos fundamentais, caso ainda não existam.

Exemplo conceitual:

```ts
export interface FormatProvider<TInput, TOutput> {
  readonly format: string;
  import(input: TInput): Promise<TOutput>;
  export(document: TOutput): Promise<TInput>;
}
```

Ajustar a nomenclatura ao domínio real do projeto.

---

# COMANDOS COMPARTILHADOS

Preparar uma estrutura para que comandos CAD possam futuramente ser compartilhados.

Separar:

* definição do comando;
* parâmetros;
* validação;
* execução sobre o modelo;
* resultado;
* histórico;
* desfazer;
* refazer;
* feedback para a interface.

A interface Desktop e a interface Mobile deverão apenas:

1. capturar a intenção do usuário;
2. construir os parâmetros;
3. chamar o comando compartilhado;
4. apresentar o resultado.

Não implementar novos comandos CAD nesta etapa.

Não migrar todos os comandos existentes de uma única vez caso isso represente risco.

Criar a fundação e, se necessário, migrar apenas um caso simples como prova arquitetural, sem alterar seu comportamento.

---

# TIPOS E CONTRATOS

Centralizar tipos que representem conceitos compartilhados, como:

* identificadores;
* coordenadas;
* pontos;
* vetores;
* unidades;
* precisão;
* documentos;
* entidades;
* comandos;
* resultados;
* erros;
* permissões;
* licenças;
* usuários;
* ambientes;
* flags.

Evitar tipos genéricos excessivos.

Evitar o uso de `any`.

Utilizar tipos explícitos, imutáveis quando adequado e documentados.

---

# GERENCIAMENTO DE DEPENDÊNCIAS

Configurar o compartilhamento de pacotes sem:

* imports relativos frágeis;
* cópia manual de arquivos;
* links simbólicos dependentes do sistema operacional;
* dependências circulares;
* acoplamento entre aplicativos;
* duplicação de versões incompatíveis.

Utilizar a solução de workspaces já adotada pelo projeto ou escolher uma solução compatível com a estrutura atual.

Não trocar o gerenciador de pacotes sem necessidade.

Não atualizar dependências indiscriminadamente.

---

# ALIASES E RESOLUÇÃO DE MÓDULOS

Configurar aliases consistentes para Desktop, Mobile, TypeScript, testes e bundlers.

Exemplo conceitual:

```text
@nexact/core
@nexact/geometry
@nexact/commands
@nexact/dnx
@nexact/types
@nexact/utils
```

Garantir compatibilidade com:

* TypeScript;
* bundler Desktop;
* Metro Bundler;
* testes;
* lint;
* build;
* preview.

Não criar aliases que funcionem apenas no editor.

---

# COMPATIBILIDADE COM REACT NATIVE

Auditar os pacotes compartilhados para impedir dependências incompatíveis com React Native.

Evitar, nos pacotes compartilhados:

* `window`;
* `document`;
* `localStorage`;
* `Buffer` sem polyfill planejado;
* `fs`;
* `path`;
* APIs Node.js não disponíveis no mobile;
* bibliotecas exclusivas de navegador;
* bibliotecas exclusivas do Electron.

Quando algum recurso for necessário, utilizar adaptadores de plataforma.

---

# CONFIGURAÇÃO TYPESCRIPT

Criar ou consolidar configurações TypeScript compartilhadas.

Prever configurações específicas para:

* base;
* packages;
* Desktop;
* Mobile;
* testes;
* scripts.

Exemplo conceitual:

```text
tooling/typescript/
├── base.json
├── library.json
├── desktop.json
├── mobile.json
└── tests.json
```

Manter:

* modo estrito;
* consistência de imports;
* prevenção de dependências circulares quando possível;
* boa experiência no editor;
* build reproduzível.

---

# ESLINT E PRETTIER

Consolidar configurações compartilhadas de qualidade.

Garantir regras compatíveis com:

* TypeScript;
* React;
* React Native;
* Electron;
* testes.

Evitar regras conflitantes entre os aplicativos.

Não realizar reformatação massiva de arquivos sem relação com esta etapa.

---

# TESTES ARQUITETURAIS

Criar testes mínimos para validar:

* importação de um pacote compartilhado pelo Desktop;
* importação do mesmo pacote pelo Mobile;
* ausência de dependências específicas de plataforma no núcleo compartilhado;
* funcionamento de tipos compartilhados;
* execução de uma função simples de domínio;
* serialização básica de um objeto compartilhado, caso já exista suporte DNX;
* build independente dos pacotes envolvidos.

Se aplicável, incluir verificação automatizada contra dependências circulares.

---

# PROVA DE INTEGRAÇÃO

Implementar uma prova simples e não destrutiva de compartilhamento.

Exemplo:

1. criar uma constante ou serviço de informações do núcleo;
2. expor nome, versão e ambiente da arquitetura compartilhada;
3. consumir o mesmo módulo no Desktop;
4. consumir o mesmo módulo no Mobile;
5. apresentar essa informação apenas em uma área técnica, tela de diagnóstico ou preview de desenvolvimento.

Não alterar a experiência principal do usuário.

Não criar funcionalidade CAD apenas para demonstrar o compartilhamento.

---

# DOCUMENTAÇÃO

Criar ou atualizar documentação contendo:

* visão geral do monorepo;
* diagrama dos aplicativos e pacotes;
* responsabilidades de cada camada;
* regras de dependência;
* fluxo de comunicação entre interface e núcleo;
* estratégia de adaptadores;
* estratégia do NGE;
* estratégia do DNX;
* estratégia de tradução de formatos;
* convenções de importação;
* instruções para criar novos pacotes;
* instruções para consumir pacotes no Desktop;
* instruções para consumir pacotes no Mobile;
* riscos e limitações atuais;
* plano de migração incremental.

Criar uma matriz semelhante a:

| Módulo              |        Compartilhado |       Desktop |    Mobile |        Futuro |
| ------------------- | -------------------: | ------------: | --------: | ------------: |
| Geometria           |                  Sim |       Consome |   Consome | Web/Converter |
| Interface           |                  Não |       Própria |   Própria |       Própria |
| DNX                 |                  Sim |       Consome |   Consome | Web/Converter |
| Sistema de arquivos |             Contrato |     Adaptador | Adaptador |     Adaptador |
| Gestos              |                  Não | Não aplicável |   Próprio |       Próprio |
| Licenciamento       | Núcleo compartilhado |     Adaptador | Adaptador |     Adaptador |

Ajustar a matriz conforme a implementação real.

---

# SEGURANÇA E PROPRIEDADE INTELECTUAL

Manter as diretrizes do ecossistema NEXACT:

* desenvolvimento independente;
* não copiar código, interface, recursos visuais ou arquitetura proprietária de concorrentes;
* documentar autoria e decisões técnicas;
* não expor segredos;
* manter chaves privadas no backend;
* preparar licenciamento validado pelo servidor;
* utilizar apenas dependências com licenças compatíveis;
* registrar novas dependências e respectivas licenças;
* evitar pacotes abandonados ou sem procedência confiável.

Não inserir comentários, arquivos ou metadados desnecessários que façam referência a ferramentas de geração de código.

A documentação deverá descrever as decisões técnicas de forma profissional e objetiva.

---

# MONETIZAÇÃO E EDIÇÕES

Preparar a arquitetura compartilhada para suportar futuramente:

* versão Free;
* anúncios na versão Free;
* ferramentas limitadas;
* pacotes pagos;
* licenças individuais;
* licenças profissionais;
* assinaturas;
* compras internas;
* módulos opcionais;
* Compatibility Pack;
* recursos de IA;
* sincronização em nuvem.

Criar apenas contratos ou pontos de extensão quando forem necessários para a arquitetura.

Não implementar anúncios, pagamentos, bloqueios ou assinaturas nesta etapa.

As regras de disponibilidade de recursos deverão futuramente ser centralizadas em um serviço compartilhado de permissões e licenciamento, evitando verificações espalhadas pela interface.

---

# RESTRIÇÕES DESTA ETAPA

Não implementar:

* novas ferramentas CAD;
* viewport mobile;
* gestos;
* renderização;
* grid;
* snap;
* seleção;
* importação DXF;
* exportação DXF;
* DWG;
* anúncios;
* compras internas;
* sincronização;
* login;
* IA;
* câmera;
* GPS;
* realidade aumentada.

Não realizar uma reescrita total do Desktop.

Não interromper funcionalidades existentes.

Não excluir módulos antigos sem confirmar que todos os consumidores foram migrados.

---

# CRITÉRIOS DE ACEITAÇÃO

A etapa será considerada concluída quando:

1. Desktop e Mobile estiverem organizados em uma arquitetura compartilhada coerente.

2. Existir pelo menos um pacote interno consumido pelas duas plataformas.

3. O núcleo compartilhado estiver livre de dependências diretas de React Native, Electron e APIs visuais.

4. Os aliases funcionarem no editor, lint, testes, build e preview.

5. A arquitetura do NGE estiver documentada e preparada para consumo multiplataforma.

6. A arquitetura do formato DNX estiver documentada e preparada para uso multiplataforma.

7. Existirem contratos iniciais para recursos dependentes de plataforma, quando necessários.

8. O NexactCAD Desktop continuar funcionando sem regressões.

9. O NexactCAD Mobile continuar iniciando corretamente.

10. As validações automatizadas forem concluídas.

11. A documentação estiver atualizada.

12. O projeto estiver preparado para o:

**M03 — Configuração e Consolidação do React Native/Expo**

---

# AO FINAL DA IMPLEMENTAÇÃO

1. Atualizar toda a documentação técnica relacionada às alterações realizadas.

2. Executar todas as validações aplicáveis:

   * lint;
   * typecheck;
   * build dos pacotes compartilhados;
   * build do Desktop;
   * build do Mobile;
   * testes automatizados;
   * verificação de dependências circulares, quando aplicável.

3. Confirmar que as funcionalidades existentes do NexactCAD Desktop continuam funcionando.

4. Se todas as validações forem concluídas com sucesso:

   * criar um commit descritivo;
   * realizar o push para o repositório principal;
   * aguardar a publicação ou distribuição automática, quando aplicável;
   * informar o resultado do processo e quaisquer erros encontrados.

5. Atualizar o preview do NexactCAD Desktop para refletir a versão mais recente.

6. Permitir a visualização e o preview do NexactCAD Mobile, disponibilizando pelo menos uma das alternativas compatíveis com o ambiente:

   * Expo Web;
   * Expo Go;
   * Development Build;
   * emulador Android;
   * dispositivo Android conectado.

7. Manter o preview acessível e funcional para validação visual imediata do produto.

8. Na tela ou área técnica do preview, demonstrar que Desktop e Mobile estão consumindo o mesmo módulo compartilhado, sem comprometer a interface principal.

9. Apresentar um relatório objetivo contendo:

   * arquitetura encontrada inicialmente;
   * arquitetura implementada;
   * módulos compartilhados criados ou consolidados;
   * módulos exclusivos do Desktop;
   * módulos exclusivos do Mobile;
   * arquivos criados, movidos ou modificados;
   * dependências adicionadas ou removidas;
   * riscos ou limitações identificados;
   * resultado de cada validação;
   * como executar o Desktop;
   * como executar e visualizar o Mobile;
   * como verificar o compartilhamento de código;
   * pendências encontradas;
   * confirmação de que o projeto está pronto para o M03.
