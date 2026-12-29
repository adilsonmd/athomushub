# athomushub
Hub de todas as minhas aplicações

Portfólio online do Adilson, publicado em [athomushub.com.br](https://athomushub.com.br). React + Vite, [Base UI](https://base-ui.com) e CSS puro.

```sh
npm install
npm run dev      # desenvolvimento
npm run build    # gera o site estático em dist/
```

## Adicionar um projeto

1. Coloque o print em `public/projetos/`.
2. Adicione um item em `projects`, no arquivo `src/content.js`. `url`, `code`, `note` e `details` são opcionais.

Os textos do perfil e os contatos ficam no mesmo arquivo.

## Publicar

No servidor, com o serviço `hub` no `docker-compose.yml` apontando para esta pasta (`build: context: ./hub`):

```sh
git pull --ff-only
cd .. && docker compose up -d --build hub
```
