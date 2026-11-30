// Elea à Mesa: monta categorias, cards e o detalhe do prato a partir de mesa-pratos.js.
import { CATEGORIAS, PRATOS } from "./mesa-pratos.js";

const $ = (s, el = document) => el.querySelector(s);
const esc = (t = "") => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reais = (p) => "R$ " + p.toLocaleString("pt-BR");
const valor = (p) => (p.preco == null ? `<span class="selo">${esc(p.selo || "")}</span>` : reais(p.preco));
const recorte = (src) => src.includes("pratos-recorte/");
const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;

const cats = CATEGORIAS.filter((c) => PRATOS.some((p) => p.categoria === c.id));
const nomeCat = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c.nome]));
// ordem de navegação do detalhe = ordem em que os pratos aparecem na página
const ordem = cats.flatMap((c) => PRATOS.filter((p) => p.categoria === c.id));

const chips = $("[data-mesa-chips]");
const lista = $("[data-mesa-lista]");

chips.innerHTML = cats.map((c, i) =>
  `<a class="chip" href="#cat-${c.id}"${i ? "" : ' aria-current="true"'}>${esc(c.nome)}</a>`).join("");

let n = 0;
lista.innerHTML = cats.map((c) => `
  <section class="cat" id="cat-${c.id}" aria-labelledby="t-${c.id}">
    <header class="cat__topo">
      <h2 id="t-${c.id}">${esc(c.nome)}</h2>${c.sub ? `<p>${esc(c.sub)}</p>` : ""}
      <span class="ornamento" aria-hidden="true"></span>
    </header>
    <ul class="cat__lista">${ordem.filter((p) => p.categoria === c.id).map((p) => {
      const f = p.fotos[0];
      return `<li><button class="card${p.destaque ? " card--grande" : ""}" type="button" data-prato="${ordem.indexOf(p)}">
        <span class="card__foto${recorte(f.src) ? " is-recorte" : ""}"><img src="${esc(f.src)}" alt="${esc(f.alt)}" ${n++ < 2 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></span>
        <span class="card__txt">
          <span class="card__nome">${esc(p.nome)}</span>
          ${p.descricao ? `<span class="card__desc">${esc(p.descricao)}</span>` : ""}
          <span class="card__preco">${valor(p)}</span>
        </span>
      </button></li>`;
    }).join("")}</ul>
    ${c.nota ? `<p class="cat__nota">${c.nota}</p>` : ""}
  </section>`).join("");

// Categorias: toque rola até a seção; a categoria visível fica marcada (e o chip vem para a vista)
const marcar = (id) => {
  for (const a of chips.children) {
    const ativo = a.hash === "#cat-" + id;
    a.toggleAttribute("aria-current", ativo);
    if (ativo) chips.scrollTo({ left: a.offsetLeft - 18, behavior: suave ? "smooth" : "auto" });
  }
};
chips.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a) return;
  e.preventDefault();
  $(a.hash).scrollIntoView({ behavior: suave ? "smooth" : "auto" });
});
const espia = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) marcar(e.target.id.slice(4));
}, { rootMargin: "-30% 0px -65% 0px" });
lista.querySelectorAll(".cat").forEach((s) => espia.observe(s));

// Detalhe do prato
const dlg = $("[data-detalhe]");
const galeria = $("[data-galeria]", dlg);
const pontos = $("[data-pontos]", dlg);
const whats = document.body.dataset.whats;
let atual = 0;

function abrir(i, empurrar = true) {
  atual = (i + ordem.length) % ordem.length;
  const p = ordem[atual];
  const midias = p.fotos.map((f) =>
    `<figure class="${recorte(f.src) ? "is-recorte" : ""}"><img src="${esc(f.src)}" alt="${esc(f.alt)}" decoding="async"></figure>`);
  // vídeo (opcional): entra depois das fotos quando o prato tiver "video" em mesa-pratos.js
  if (p.video) midias.push(`<figure><video src="${esc(p.video)}" poster="${esc(p.fotos[0].src)}" controls playsinline preload="none"></video></figure>`);
  galeria.innerHTML = midias.join("");
  galeria.scrollLeft = 0;
  pontos.innerHTML = midias.length > 1 ? midias.map((_, k) => `<span${k ? "" : ' class="is-ativo"'}></span>`).join("") : "";
  $("[data-cat]", dlg).textContent = nomeCat[p.categoria];
  $("[data-nome]", dlg).textContent = p.nome;
  $("[data-preco]", dlg).textContent = p.preco == null ? "" : reais(p.preco);
  $("[data-desc]", dlg).textContent = p.descricao || "";
  $("[data-duvida]", dlg).href = whats + "?text=" + encodeURIComponent(`Olá, Elea! Tenho uma dúvida sobre o prato ${p.nome}.`);
  dlg.scrollTop = 0;
  if (!dlg.open) {
    dlg.showModal();
    if (empurrar) history.pushState({ prato: 1 }, "", "#" + p.id);
  } else history.replaceState(history.state, "", "#" + p.id);
}

lista.addEventListener("click", (e) => {
  const b = e.target.closest("[data-prato]");
  if (b) abrir(+b.dataset.prato);
});
dlg.addEventListener("click", (e) => {
  if (e.target === dlg || e.target.closest("[data-fechar]")) dlg.close();
  const passo = e.target.closest("[data-passo]");
  if (passo) abrir(atual + +passo.dataset.passo);
});
galeria.addEventListener("scroll", () => {
  const k = Math.round(galeria.scrollLeft / galeria.clientWidth);
  [...pontos.children].forEach((s, j) => s.classList.toggle("is-ativo", j === k));
}, { passive: true });
// Voltar do celular fecha o detalhe; fechar o detalhe tira o #prato do endereço
dlg.addEventListener("close", () => {
  galeria.querySelector("video")?.pause();
  if (history.state?.prato) history.back();
  else history.replaceState(null, "", location.pathname + location.search);
});
addEventListener("popstate", () => { if (dlg.open) dlg.close(); });

// Link direto para um prato: elea-a-mesa.html#caramelle
const inicial = ordem.findIndex((p) => "#" + p.id === location.hash);
if (inicial >= 0) abrir(inicial, false);
