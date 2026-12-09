# Aniveli — Fase 01

App web e mobile em Expo, React Native e TypeScript para identidade, pets e rotina. A navegação usa Expo Router; autenticação, pets e atividades usam Firebase Authentication, Cloud Firestore e Firebase Storage quando o projeto Firebase estiver configurado.

## Requisitos

- Node.js compatível com o Expo SDK 58 (Node `^22.13.0` ou `>=24.3.0`).
- npm, Expo Go compatível ou simulador/emulador Android/iOS.
- Projeto Firebase com Authentication (provedor E-mail/Senha), Firestore e Storage habilitados.

## Configuração

1. Instale as dependências: `npm install`.
2. O `.env` local já está preenchido com a configuração web fornecida para o projeto `infra-ars`. As chaves `EXPO_PUBLIC_*` são configurações públicas do cliente; nunca coloque credenciais administrativas, service accounts ou chaves privadas no app.
3. No console Firebase do projeto `infra-ars`, habilite Authentication com E-mail/Senha e crie as instâncias do Cloud Firestore e Storage, caso ainda não existam.
4. Com o Firebase CLI autenticado e o projeto acessível, publique as regras e índices versionados neste repositório: `npx firebase-tools deploy --only firestore,storage --project infra-ars`.
5. Execute `npx expo install --check` para alinhar as bibliotecas Expo com o SDK instalado.
6. Para desenvolvimento web local, rode `npm run web`. Para gerar os arquivos estáticos, rode `npm run web:build` (saída em `dist/`). Para publicar no Firebase Hosting, autentique o Firebase CLI com permissão no projeto e rode `npm run web:deploy`.

O `.env` é local e está excluído do Git. As operações remotas dependem de Authentication, Firestore, Storage e regras publicados no console/projeto Firebase.

## Estrutura

- `app/`: telas Expo Router, fluxos de autenticação, cinco abas, cadastro e perfil do pet.
- `src/components/`: controles e formulário reutilizáveis.
- `src/contexts/`: estado da sessão Firebase.
- `src/services/`: autenticação, dados de pets e rotina, e inicialização Firebase.
- `src/theme/`: paleta e medidas iniciais.
- `firestore.rules` e `storage.rules`: regras de propriedade por UID.

## Escopo desta base

O app oferece criação/login/recuperação de conta, CRUD de pets com upload de foto, rotina diária por pet com criação/edição/exclusão e conclusão, home com resumo sincronizado e interface preparatória da Aniveli IA. A IA não gera respostas nem aceita mensagens/anexos ainda. Módulos de saúde, notificações, compartilhamento entre tutores, exclusão de conta e edição de perfil do tutor ficam para etapas futuras.

> As regras do Storage autorizam arquivos de imagem de até 8 MB em `users/{uid}/pets/`. Ajuste limites e políticas de retenção conforme a configuração do produto antes de publicar.

## Comandos

- `npm start` — iniciar Expo.
- `npm run typecheck` — verificação TypeScript.
- `npm run lint` — ESLint via Expo.
