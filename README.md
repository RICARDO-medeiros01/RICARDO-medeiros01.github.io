# Portfólio — Ricardo Medeiros

Site pessoal feito com **HTML, CSS e JavaScript puros**, sem frameworks e sem etapa de build.

## Estrutura

```
portfolio/
├── index.html            → esqueleto das seções (raramente precisa mexer)
├── blog.html             → página do Blog (os artigos vêm do data.js)
├── README.md
└── assets/
    ├── css/style.css     → visual (cores e fontes nas variáveis do topo)
    ├── js/data.js        → TODO o conteúdo: textos, projetos, experiências, contatos
    ├── js/main.js        → lê o data.js e monta as seções
    ├── img/              → sua foto
    └── artigos/          → PDFs dos artigos do Blog
```

## Como atualizar

| Quero...                       | Edite                                              |
|--------------------------------|----------------------------------------------------|
| Adicionar um projeto           | `data.js` → lista `projetos` (copie um bloco `{ ... },`) |
| Publicar um artigo no Blog     | salve o PDF em `assets/artigos/` e adicione um bloco na lista `artigos` do `data.js` (no topo) |
| Adicionar um emprego           | `data.js` → lista `experiencias` (no topo)         |
| Mudar textos do "Sobre"        | `data.js` → `sobre`                                |
| Colocar foto                   | salve em `assets/img/` e preencha `pessoal.foto`   |
| Botão "Baixar currículo"       | salve o PDF em `assets/` e preencha `pessoal.curriculoPdf` |
| Trocar as cores principais     | `style.css` → `--cor-laranja` e `--cor-amarelo`     |
| Esconder algo (LinkedIn, etc.) | deixe o campo como `""` no `data.js`               |

## Testar localmente

Basta abrir o `index.html` no navegador (duplo clique). Não precisa de servidor.
No VS Code, a extensão **Live Server** recarrega a página sozinha a cada alteração.

## Publicar grátis

- **GitHub Pages:** crie um repositório `RICARDO-medeiros01.github.io`, envie os arquivos e o site fica em `https://ricardo-medeiros01.github.io`.
- **Vercel / Netlify:** importe o repositório; sem configuração extra.
