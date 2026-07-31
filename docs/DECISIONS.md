# Decisões arquiteturais

## ADR-001 — Expo com configuração dinâmica

**Status:** aceita. Expo reduz o custo operacional multiplataforma e `app.config.ts` permite
configuração validada por ambiente. EAS cobre builds Android e iOS.

## ADR-002 — Navegação desacoplada de filesystem

**Status:** aceita. React Navigation com stack tipada mantém rotas explícitas e evita acoplar a
estrutura modular ao mecanismo de arquivos.

## ADR-003 — Estado por responsabilidade

**Status:** aceita. Zustand cuida de estado local/global do cliente; TanStack Query, de estado do
servidor. AsyncStorage guarda dados públicos e Secure Store, segredos.

## ADR-004 — Integrações por contratos

**Status:** aceita. NGE, DNX e serviços NEXACT entram por contratos independentes de plataforma.
M01 fornece apenas o registro e os tipos, respeitando a proibição de implementar funcionalidades.
