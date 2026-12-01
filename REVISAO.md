# Revisão da versão independente

- Dados dos quatro projetos preservados, inclusive todas as tecnologias da versão restaurada.
- Rodapé removido; CSS centralizado; não há dependência do Portfolium, Cosmic, AWS, Router ou Helmet.
- Testes reais de dados executados com Node 22.16: 2 testes passaram, incluindo os três filtros e filtro vazio.
- Sintaxe TypeScript/TSX verificada por transpilação; configuração e estrutura do ZIP verificadas.
- Workflow de Pages incluído; usa npm ci, testes, checagem de tipos, build e publicação.
- package-lock.json não incluído: a instalação offline falhou por falta de cache. O primeiro npm install no computador gera o lockfile, que deve ser enviado ao GitHub.
- Não foram executados build com dependências reais, navegador, deploy, nem configuração autenticada de GitHub/Cloudflare.
