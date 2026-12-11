# Deploy gratuito: API + banco + front

Guia para colocar o Finflow no ar e usar no iPhone e no PC. Tudo no plano gratuito:

| Parte | Onde | Por quê |
| --- | --- | --- |
| Banco PostgreSQL | **Neon** | Postgres gerenciado e gratuito, sem prazo de validade |
| API (este repositório) | **Render**, Web Service | Faz o deploy direto do GitHub, com HTTPS automático |
| Front (`finflow-ai-web`) | **Render**, Static Site | Mesmo painel da API, gratuito e sempre ligado |

> O Postgres gratuito do próprio Render expira depois de 30 dias, por isso o banco fica no Neon.

**Limite do plano gratuito:** a API "dorme" depois de 15 minutos sem uso. A primeira abertura depois disso leva perto de 1 minuto; as seguintes são instantâneas. O front não dorme. Se isso incomodar, o plano pago mais barato do Render (Starter) deixa a API sempre ligada.

Tempo total: uns 20 minutos.

---

## 0. Antes de começar

Faça o merge dos dois pull requests (API e front) na branch `main`. O Render publica a partir da `main`.

## 1. Banco no Neon

1. Entre em <https://neon.tech> e crie a conta com **Continuar com GitHub**.
2. Crie um projeto:
   - **Nome:** `finflow`
   - **Postgres:** a versão mais recente
   - **Região:** **AWS US East (N. Virginia)**, a mesma região da API no Render, para as consultas ficarem rápidas.
3. Na tela do projeto, clique em **Connect**.
4. **Desligue** a opção **Connection pooling**. As migrations do Prisma precisam da conexão direta.
5. Copie a connection string. Ela tem este formato:

   ```
   postgresql://usuario:senha@ep-xxxx.us-east-1.aws.neon.tech/neondb?sslmode=require
   ```

   Guarde-a para o passo 2. Ela dá acesso total ao banco: não cole em lugar público.

## 2. API no Render

1. Entre em <https://render.com> e crie a conta com **GitHub**. Quando ele pedir, libere o acesso aos repositórios `finflow-ai-api` e `finflow-ai-web`.
2. No painel, clique em **New → Blueprint** e escolha `finflow-ai-api`. O Render lê o arquivo `render.yaml` e já configura build, start, health check e as chaves JWT (geradas sozinhas).
3. Ele vai pedir as variáveis marcadas como manuais:
   - `DATABASE_URL`: a connection string do Neon.
   - `CORS_ORIGIN`: por enquanto, `https://finflow-web.onrender.com`. Você confere o endereço real no passo 4.
4. Clique em **Apply** e espere o deploy terminar (uns 3 a 5 minutos). No primeiro start ele cria as tabelas no Neon (`prisma migrate deploy`).
5. Copie o endereço do serviço, algo como `https://finflow-api.onrender.com` (o Render pode acrescentar um sufixo se o nome já existir).
6. Teste no navegador: `https://SEU-ENDERECO/health` deve mostrar `{"status":"ok"}`.

## 3. Front no Render

1. **New → Blueprint** de novo, agora escolhendo `finflow-ai-web`.
2. Em `VITE_API_URL`, cole o endereço da API do passo 2.5, **sem barra no final**.
3. **Apply**. O build leva 1 ou 2 minutos.
4. Copie o endereço do front, algo como `https://finflow-web.onrender.com`.

## 4. Ligar o front à API (CORS)

1. Abra o serviço **finflow-api** → **Environment**.
2. Confira se `CORS_ORIGIN` é **exatamente** o endereço do front (com `https://` e sem barra no final). Se o Render deu outro nome ao front, corrija.
3. Para usar também em desenvolvimento, dá para listar vários endereços separados por vírgula:
   `https://finflow-web.onrender.com,http://localhost:3000`
4. **Save Changes**. A API reinicia sozinha.

## 5. Criar sua conta e fechar o cadastro

1. No PC, abra o endereço do front e clique em **Criar conta**.
2. Fechar na API: **finflow-api → Environment**, mude `ALLOW_SIGNUP` para `false` e salve. A partir daí, `POST /users` responde "O cadastro está fechado".
3. Esconder a tela no front: **finflow-web → Environment**, mude `VITE_ALLOW_SIGNUP` para `false` e salve. Se o Render não refizer o build sozinho, use **Manual Deploy → Deploy latest commit**.

## 6. Instalar no iPhone

1. Abra o endereço do front no **Safari**.
2. Toque em **Compartilhar → Adicionar à Tela de Início**.
3. Entre com seu e-mail e senha.

O app abre em tela cheia e se atualiza sozinho a cada deploy. No PC, o Chrome e o Edge também permitem instalar como app (ícone de instalar na barra de endereço).

---

## O que já vem protegido

- **HTTPS** em tudo, automático no Render.
- **Senhas** com bcrypt. **Login** com JWT de 2 horas e refresh token rotativo de 30 dias, revogado no logout.
- **Limite de tentativas de login:** 10 erros por IP a cada 15 minutos. Depois disso, a API responde "Muitas tentativas" até o tempo passar. Logins certos não contam.
- **Cadastro fechado** com `ALLOW_SIGNUP=false`.
- **CORS** só aceita o endereço do front.
- **Headers de segurança** com `helmet`.
- **Swagger desligado em produção.** Para ligar, defina `ENABLE_DOCS=true`.
- A API não sobe em produção se `JWT_SECRET` ou `REFRESH_TOKEN_SECRET` tiverem menos de 32 caracteres.

## Variáveis da API

| Variável | Valor em produção |
| --- | --- |
| `DATABASE_URL` | Connection string direta do Neon |
| `JWT_SECRET`, `REFRESH_TOKEN_SECRET` | Geradas pelo Render. Para trocar: `openssl rand -base64 48`. Trocar desloga todo mundo |
| `CORS_ORIGIN` | Endereço do front |
| `ALLOW_SIGNUP` | `false` depois de criar a conta |
| `TZ` | `America/Sao_Paulo`, para "semana", "mês" e "ano" virarem à meia-noite de Brasília |
| `NODE_ENV` | `production` |

## Quando algo dá errado

| Sintoma | O que fazer |
| --- | --- |
| Front mostra erro de rede ao entrar | Confira `CORS_ORIGIN` na API e `VITE_API_URL` no front (com `https://`, sem barra no final) |
| Primeira abertura do dia demora | É a API acordando no plano gratuito. Espere até 1 minuto |
| Deploy da API falha em `prisma migrate deploy` | A `DATABASE_URL` deve ser a conexão **direta** do Neon (sem `-pooler` no endereço) |
| Log diz `Missing environment variables` | Falta alguma variável em **Environment** |
| "Muitas tentativas" no login | Espere 15 minutos |

## Atualizações

Cada merge na `main` publica sozinho a nova versão (API e front). Migrations novas rodam no start da API.
