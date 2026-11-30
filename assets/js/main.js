/* ==========================================================================
   MAIN.JS — LÊ OS DADOS DE data.js E MONTA AS SEÇÕES DO SITE
   Normalmente você não precisa mexer aqui para atualizar conteúdo.
   Organização:
     1. Utilitários
     2. Uma função "render" por seção
     3. Comportamentos (menu, tema, animações, boot, baralho, contadores, adesivos)
     4. Inicialização
   ========================================================================== */

(function () {
  "use strict";

  const dados = PORTFOLIO;

  /* ---------- 1. UTILITÁRIOS ---------- */

  // Seleciona um elemento pelo id
  const $ = (id) => document.getElementById(id);

  // Escapa texto para evitar que caracteres como < > quebrem o HTML
  function esc(texto) {
    const div = document.createElement("div");
    div.textContent = texto ?? "";
    return div.innerHTML;
  }

  // Cria um link que abre em nova aba (usado em projetos e contato)
  function linkExterno(url, texto, classe = "") {
    return `<a href="${esc(url)}" class="${classe}" target="_blank" rel="noopener noreferrer">${texto}</a>`;
  }

  /* ---------- 2. RENDERIZAÇÃO DAS SEÇÕES ---------- */

  function renderInicio() {
    const p = dados.pessoal;
    document.title = p.nome;
    $("logo-nome").textContent = p.nome.split(" ")[0].toLowerCase();
    $("hero-nome").textContent = p.nome;
    $("hero-cargo").textContent = p.cargo;
    $("hero-chamada").textContent = p.chamada;
    $("hero-local").textContent = `📍 ${p.cidade}`;

    let acoes = `<a href="#projetos" class="btn btn--primary">Ver projetos</a>`;
    acoes += `<a href="#contato" class="btn btn--ghost">Entrar em contato</a>`;
    if (p.curriculoPdf) {
      acoes += `<a href="${esc(p.curriculoPdf)}" class="btn btn--ghost" download>Baixar currículo</a>`;
    }
    $("hero-acoes").innerHTML = acoes;

    $("hero-avatar").innerHTML = p.foto
      ? `<img src="${esc(p.foto)}" alt="Foto de ${esc(p.nome)}">`
      : `<span>${esc(p.iniciais)}</span>`;
  }

  function renderSobre() {
    $("sobre-texto").innerHTML = dados.sobre.map((par) => `<p>${esc(par)}</p>`).join("");
    $("sobre-destaques").innerHTML = dados.destaques
      .map((d) => `<li class="stat"><strong>${esc(d.valor)}</strong><span>${esc(d.rotulo)}</span></li>`)
      .join("");
  }

  function renderHabilidades() {
    $("lista-habilidades").innerHTML = dados.habilidades
      .map(
        (g) => `
        <article class="card skill-group">
          <h3>${esc(g.grupo)}</h3>
          <ul class="tags">${g.itens.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
        </article>`
      )
      .join("");
  }

  function renderExperiencias() {
    $("lista-experiencias").innerHTML = dados.experiencias
      .map(
        (e) => `
        <li class="timeline__item reveal">
          <span class="timeline__period">${esc(e.periodo)}</span>
          <h3>${esc(e.cargo)} <span class="accent">@ ${esc(e.empresa)}</span></h3>
          <p>${esc(e.descricao)}</p>
        </li>`
      )
      .join("");

    $("lista-formacao").innerHTML = dados.formacao
      .map(
        (f) => `
        <li class="card education__item reveal">
          <h4>${esc(f.curso)}</h4>
          <p>${esc(f.instituicao)}</p>
          <span class="education__status">${esc(f.status)}</span>
        </li>`
      )
      .join("");
  }

  // Um card de projeto. "emDesenvolvimento" troca o ano por um selo de "em construção"
  function cardProjeto(proj, emDesenvolvimento = false) {
    const links = [
      proj.demo && linkExterno(proj.demo, "Ver online ↗", "project__link"),
      proj.codigo && linkExterno(proj.codigo, "Código ↗", "project__link"),
    ]
      .filter(Boolean)
      .join("");

    const selo = emDesenvolvimento
      ? `<span class="project__year project__status">🚧 em desenvolvimento</span>`
      : `<span class="project__year">${esc(proj.ano)}</span>`;

    return `
    <article class="card project reveal">
      <header class="project__head">
        <span class="project__icon" aria-hidden="true">&lt;/&gt;</span>
        ${selo}
      </header>
      <h3>${esc(proj.titulo)}</h3>
      <p>${esc(proj.descricao)}</p>
      <ul class="tags tags--small">${proj.tecnologias.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      ${links ? `<div class="project__links">${links}</div>` : ""}
    </article>`;
  }

  function renderProjetos() {
    $("lista-projetos").innerHTML = dados.projetos.map((p) => cardProjeto(p)).join("");
    $("lista-em-desenvolvimento").innerHTML = (dados.projetosEmDesenvolvimento || [])
      .map((p) => cardProjeto(p, true))
      .join("");
  }

  // Faixa rolando: todas as habilidades, repetidas 2x para o loop não ter "emenda"
  function renderFaixa() {
    const itens = dados.habilidades.flatMap((g) => g.itens);
    const uma = itens.map((i) => `<span>${esc(i)}</span>`).join("");
    $("faixa").innerHTML = uma + uma;
  }

  function renderContato() {
    const c = dados.contato;
    const itens = [];

    if (c.email) itens.push(`<li><a href="mailto:${esc(c.email)}" class="btn btn--primary">✉ ${esc(c.email)}</a></li>`);
    if (c.github) itens.push(`<li>${linkExterno(c.github, "GitHub", "btn btn--ghost")}</li>`);
    if (c.linkedin) itens.push(`<li>${linkExterno(c.linkedin, "LinkedIn", "btn btn--ghost")}</li>`);
    if (c.x) itens.push(`<li>${linkExterno(c.x, "X", "btn btn--ghost")}</li>`);

    $("lista-contato").innerHTML = itens.join("");
  }

  // Rodapé (aparece no início e no blog)
  function renderRodape() {
    $("footer-nome").textContent = dados.pessoal.nome;
    $("ano-atual").textContent = new Date().getFullYear();
  }

  // Blog: um card por artigo, ou um aviso enquanto a lista estiver vazia
  function renderArtigos() {
    const artigos = dados.artigos || [];
    if (artigos.length === 0) {
      $("lista-artigos").innerHTML = `
        <article class="card artigo artigo--vazio reveal">
          <span class="artigo__icone" aria-hidden="true">&gt;_</span>
          <h2>Em breve</h2>
          <p>O primeiro artigo está sendo escrito. Volte em breve!</p>
        </article>`;
      return;
    }

    $("lista-artigos").innerHTML = artigos
      .map((a) => {
        const tipo = a.tipo || "Artigo";
        // Página do próprio site abre na mesma aba; PDF ou site externo abre em aba nova
        const externo = /^https?:|\.pdf$/i.test(a.arquivo || "");
        const botao = !a.arquivo
          ? ""
          : externo
            ? linkExterno(a.arquivo, `Ler ${tipo.toLowerCase()} ↗`, "btn btn--primary artigo__botao")
            : `<a href="${esc(a.arquivo)}" class="btn btn--primary artigo__botao">Ler ${esc(tipo.toLowerCase())} →</a>`;

        return `
        <article class="card artigo reveal">
          <span class="artigo__data">${esc(tipo)} · ${esc(a.data)}</span>
          <h2>${esc(a.titulo)}</h2>
          <p>${esc(a.resumo)}</p>
          ${a.palavrasChave?.length ? `<ul class="tags tags--small">${a.palavrasChave.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
          ${botao}
        </article>`;
      })
      .join("");
  }

  /* ---------- 3. COMPORTAMENTOS ---------- */

  // Menu hambúrguer no celular
  function iniciarMenu() {
    const botao = $("menu-toggle");
    const menu = $("menu");

    const fechar = () => {
      menu.classList.remove("is-open");
      botao.setAttribute("aria-expanded", "false");
    };

    botao.addEventListener("click", () => {
      const aberto = menu.classList.toggle("is-open");
      botao.setAttribute("aria-expanded", String(aberto));
    });

    // Fecha o menu ao clicar em um link
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", fechar));
  }

  // Tema claro/escuro, lembrando a escolha do visitante
  function iniciarTema() {
    const CHAVE = "portfolio-tema";
    const raiz = document.documentElement;

    try {
      const salvo = localStorage.getItem(CHAVE);
      if (salvo) raiz.dataset.theme = salvo;
    } catch (_) { /* navegador sem localStorage: segue com o padrão */ }

    $("theme-toggle").addEventListener("click", () => {
      const novo = raiz.dataset.theme === "dark" ? "light" : "dark";
      raiz.dataset.theme = novo;
      try { localStorage.setItem(CHAVE, novo); } catch (_) {}
    });
  }

  // Animação suave ao rolar a página
  function iniciarAnimacoes() {
    const elementos = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elementos.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("is-visible");
            observer.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    elementos.forEach((el) => observer.observe(el));
  }

  // Destaca no menu a seção que está visível
  function iniciarMenuAtivo() {
    const links = document.querySelectorAll(".nav__menu a[href^='#']");
    const secoes = [...links].map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          links.forEach((a) =>
            a.classList.toggle("is-active", a.getAttribute("href") === `#${entrada.target.id}`)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    secoes.forEach((s) => observer.observe(s));
  }

  // Quem pediu "menos movimento" no sistema não vê animações
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Tela de boot: conta de 0% a 100% no mesmo tempo da animação do CSS
  function iniciarBoot() {
    const loader = $("loader");
    if (!loader) return;
    if (semMovimento) return loader.remove();

    const duracao = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--duracao-boot")) * 1000;
    const pct = $("loader-pct");
    const inicio = performance.now();
    const passo = (agora) => {
      const p = Math.min(100, Math.round(((agora - inicio) / duracao) * 100));
      pct.textContent = `${p}%`;
      if (p < 100) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
    // Quando a animação de saída termina, tira o loader da página
    loader.addEventListener("animationend", (e) => {
      if (e.animationName === "loader-sai") loader.remove();
    });
  }

  // Baralho: os cards de habilidades começam empilhados no centro e se espalham
  function iniciarBaralho() {
    const grupo = $("lista-habilidades");
    const cards = [...grupo.children];
    if (semMovimento || !("IntersectionObserver" in window) || cards.length < 2) return;

    // Mede onde cada card está e quanto falta até o centro do grupo
    const centro = grupo.getBoundingClientRect();
    const cx = centro.left + centro.width / 2;
    const cy = centro.top + centro.height / 2;
    const giros = [-8, 6, -3, 10];
    cards.forEach((card, i) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--dx", `${cx - (r.left + r.width / 2)}px`);
      card.style.setProperty("--dy", `${cy - (r.top + r.height / 2)}px`);
      card.style.setProperty("--rot", `${giros[i % giros.length]}deg`);
      card.style.zIndex = cards.length - i;
      card.style.transitionDelay = `${i * 90}ms`;
    });
    grupo.classList.add("deck");

    const observer = new IntersectionObserver(
      (entradas) => {
        if (!entradas[0].isIntersecting) return;
        observer.disconnect();
        grupo.classList.add("is-aberto");
        // Depois de espalhar, tira o atraso para o hover responder na hora
        setTimeout(() => grupo.classList.add("is-pronto"), 900 + cards.length * 90);
      },
      { threshold: 0.35 }
    );
    observer.observe(grupo);
  }

  // Números do "Sobre" contam de 0 até o valor quando aparecem na tela
  function iniciarContadores() {
    const numeros = document.querySelectorAll(".stat strong");
    if (semMovimento || !("IntersectionObserver" in window)) return;

    const contar = (el) => {
      const [, alvo, resto] = el.textContent.match(/^(\d+)(.*)$/) || [];
      if (!alvo) return;
      const inicio = performance.now();
      const passo = (agora) => {
        const t = Math.min(1, (agora - inicio) / 1000);
        el.textContent = Math.round(alvo * (1 - (1 - t) ** 3)) + resto; // desacelera no fim
        if (t < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    };

    const observer = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        observer.unobserve(entrada.target);
        contar(entrada.target);
      });
    }, { threshold: 0.6 });
    numeros.forEach((n) => observer.observe(n));
  }

  // Adesivos em volta da foto seguem o mouse, cada um numa "profundidade"
  function iniciarAdesivos() {
    const hero = $("inicio");
    const adesivos = hero.querySelectorAll(".sticker");
    const temMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (semMovimento || !temMouse) return;

    hero.addEventListener("mousemove", (e) => {
      const x = e.clientX / window.innerWidth - 0.5;   // -0,5 (esquerda) até 0,5 (direita)
      const y = e.clientY / window.innerHeight - 0.5;
      adesivos.forEach((a) => {
        const p = Number(a.dataset.profundidade);
        a.style.setProperty("--px", `${x * p * 2}px`);
        a.style.setProperty("--py", `${y * p * 2}px`);
      });
    });
    hero.addEventListener("mouseleave", () => {
      adesivos.forEach((a) => {
        a.style.setProperty("--px", "0px");
        a.style.setProperty("--py", "0px");
      });
    });
  }

  /* ---------- 4. INICIALIZAÇÃO ---------- */

  // O mesmo arquivo serve às duas páginas: cada parte só roda se existir na página
  const ehInicio = Boolean($("inicio"));
  const ehBlog = Boolean($("lista-artigos"));

  if (ehInicio) {
    renderInicio();
    renderSobre();
    renderHabilidades();
    renderExperiencias();
    renderProjetos();
    renderFaixa();
    renderContato();
    iniciarBoot();
  }
  if (ehBlog) renderArtigos();
  renderRodape();

  iniciarMenu();
  iniciarTema();
  iniciarAnimacoes();

  if (ehInicio) {
    iniciarMenuAtivo();
    iniciarBaralho();
    iniciarContadores();
    iniciarAdesivos();
  }
})();
