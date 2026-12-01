# Dashboard independente — rafalex.dev

Endereço planejado: https://dashboard.rafalex.dev
Repositório novo: Raphyyyyy/dashboard (não use Portfolium).

## Instalação e testes
1. Extraia o ZIP em uma pasta própria, fora do Portfolium.
2. Abra a pasta dashboard-rafalex-pages no terminal e VS Code.
3. Use Node.js 22.12+ da linha 22 ou Node.js 24+.
4. Execute `npm install` (gera package-lock.json), `npm test` e `npm run build`.
5. Execute `npm run dev` e abra a URL exibida. Ctrl+C encerra.
6. Execute `npm run preview` para testar dist. Ctrl+C encerra.

## GitHub Pages
Crie um repositório vazio chamado dashboard em https://github.com/new.
Use público somente se os dados puderem ser divulgados; Pages normalmente publica
o site abertamente, inclusive quando a origem é privada em planos compatíveis.
Não adicione README, licença ou gitignore na criação.

Na pasta nova (confirme `pwd`, não use Portfolium):
```
git init -b main
git add .
git status --short
git commit -m "feat: cria dashboard de projetos"
git remote add origin https://github.com/Raphyyyyy/dashboard.git
git push -u origin main
```
O lockfile criado pelo npm install precisa ser incluído no commit.
Abra Settings > Pages do novo repositório, Build and deployment > Source:
GitHub Actions. Em Actions, selecione Publicar dashboard no GitHub Pages,
Run workflow, main, caso o primeiro push tenha ocorrido antes de habilitar Pages.
Verifique o resultado e a URL exibida em Settings > Pages.

## Cloudflare e domínio
Verifique a propriedade do domínio no GitHub, se ainda não estiver verificado.
Em Settings > Pages do repositório NOVO, Custom domain:
dashboard.rafalex.dev. Salve. Em Cloudflare > rafalex.dev > DNS > Records,
adicione CNAME, nome dashboard, destino raphyyyyy.github.io, DNS only (cinza),
TTL Auto. Não altere os registros @, www ou outros existentes.
Aguarde DNS check successful e habilite Enforce HTTPS quando disponível.
Se houver registro dashboard preexistente, investigue antes de substituir.
Não precisa editar CNAME no código: a publicação usa GitHub Actions.
Não altere SSL/TLS global ou nameservers.

## Atualizações
Edite src/data/dashboardProjetos.ts e, se modificar os dados da lista inicial,
atualize as expectativas em testes/dados.test.mjs. Rode npm test e npm run build.
Faça commit e push no NOVO repositório. O workflow publica automaticamente.

## Privacidade
Não há login. Noindex não protege o conteúdo. Não publique dados internos
sem autorização. Cloudflare DNS-only não é controle de acesso.
As tecnologias são as da lista anteriormente definida, não uma auditoria
dos repositórios originais.
