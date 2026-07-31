# NexactCAD Mobile

Fundação técnica do aplicativo CAD mobile do ecossistema NEXACT. O M01 não implementa recursos
CAD; ele estabelece a base Expo/React Native para Android e iOS, com suporte responsivo a
celulares, tablets, dobráveis e ChromeOS.

## Requisitos

- Node.js 22 ou superior
- npm 11 ou superior
- Android Studio/SDK para execução Android
- macOS com Xcode para execução iOS nativa

## Início rápido

```bash
npm install
copy .env.example .env
npm start
```

Use `a` no terminal do Expo para Android, `i` para iOS (macOS) ou `w` para Web. Também estão
disponíveis `npm run android`, `npm run ios` e `npm run web`.

## Ambientes

Selecione o ambiente com `APP_ENV=development|beta|production`. Os perfis correspondentes estão em
`eas.json`; URLs, nível de log, chave pública e flags ficam centralizados em
`config/environments.json` e são lidos por uma camada TypeScript validada.

```bash
$env:APP_ENV="beta"; npm start
```

Somente chaves **públicas** podem ser definidas na configuração Expo. Segredos de build devem ser
mantidos no EAS Secrets e credenciais de usuário no Secure Store.

## Qualidade

```bash
npm run validate
npm run build
npm run preview
```

O preview local usa o último build Web em `http://127.0.0.1:4174`.

Veja [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) para decisões arquiteturais, inicialização e
estratégia do M02.

Os prompts originais de implementação de M01 a M08 estão preservados em
[docs/prompts/README.md](docs/prompts/README.md). A presença do prompt não representa confirmação
de que a respectiva etapa foi implementada.
