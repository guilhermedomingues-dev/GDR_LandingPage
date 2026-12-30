# GDR · Landing page

Site do **Grupo Domingues Rural**. É HTML, CSS e JavaScript puros, sem build e sem Node.
As animações usam GSAP + ScrollTrigger e o smooth scroll usa Lenis, todos salvos em `vendor/`.

## Rodar localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Precisa de um servidor (os módulos JS não rodam abrindo o arquivo direto).
O site fica na Vercel (https://gdr-landingpage.vercel.app) e é publicado sozinho a cada push na `main`.

## Onde fica cada coisa

| Caminho | O que é |
|---|---|
| `index.html` | Todos os textos, na ordem das seções (comentários `<!-- 1. NAVBAR -->` etc.) |
| `css/tokens.css` | Design tokens: cores, fontes, tamanhos, raios, curvas |
| `css/base.css` | Reset, tipografia, botões em pílula, vidro, ícones |
| `css/sections.css` | Estilo de cada seção, na mesma ordem da página |
| `css/mockup.css` | O "notebook" com o dashboard do sistema |
| `js/main.js` | Liga tudo |
| `js/animations/` | Animações reutilizáveis (reveal, scrubText, countUp, media, hero, tour, segments, footer, smooth) |
| `js/ui/` | Navbar, FAQ, galeria, seletor de ramo, escala do mockup |
| `images/originais/` | Fotos originais |
| `tools/imagens.sh` | Gera AVIF/WebP/JPG otimizados a partir das originais |

## Trocar textos

Edite direto no `index.html`. Procure por **`{{PREENCHER}}`**: são os dados reais que faltam (cabeças, hectares, preço etc.).

## Trocar números que contam

```html
<dd data-count="48000">48.000</dd>               <!-- conta de 0 até 48.000 -->
<span data-count="0" data-from="4">0</span>      <!-- conta de 4 até 0 -->
```

Escreva o valor final também dentro da tag: ele aparece para quem não tem animação.
Para trocar um `{{PREENCHER}}` por número, tire a classe `todo` e coloque `data-count`.

## Trocar imagens

1. Coloque a foto em `images/originais/` **com o mesmo nome** da atual (ex.: `hero-pasto-aereo.jpg`).
2. Rode `bash tools/imagens.sh hero-pasto-aereo` (ou `bash tools/imagens.sh` para todas). Precisa do ImageMagick 7.
3. Se a proporção mudar, ajuste `width`/`height` da `<img>` no HTML.

4. Veja no celular se o assunto da foto aparece. Se não, ajuste em "Corte das fotos", no fim de `css/sections.css`.

Fotos do site (as atuais são ilustrativas, geradas por IA; troque por fotos reais da fazenda quando tiver):

| Arquivo | Onde aparece | Sugestão |
|---|---|---|
| `hero-pasto-aereo` | Hero | Drone, pasto com gado de corte, 2400 px+ |
| `gado-nelore-close` | Card do hero e bento | Nelore de perto, com brinco |
| `pasto-rodizio-aereo` | Bento | Piquetes vistos de cima |
| `curral-pesagem`, `ronda-pasto`, `vacinacao-lote` | Galeria do Pecuária | 16:10 |
| `lavoura-amanhecer`, `plantio-lavoura`, `aplicacao-lavoura` | Galeria do Safra | 16:10 |
| `ordenha-manha`, `trato-vacas`, `ordenha-tarde` | Galeria do Leite | 16:10 |
| `cocheira-manha`, `treino-pista`, `cuidados-casco` | Galeria do Elite | 16:10 |
| `fechamento-mes` | Último destaque de todas as galerias | 16:10 |
| `segmento-gado-corte`, `segmento-graos`, `segmento-gado-leiteiro`, `segmento-animais-esporte` | Segmentos | Vertical 4:5 |
| `ronda-pasto` | Origem (a mesma da galeria do Pecuária) | Cortada em 4:5 no computador |
| `cta-por-do-sol-aereo` | CTA final | Drone ao pôr do sol |

## Apps de cada ramo

O seletor da seção "Escolha o ramo" (`#apps`) mostra um bloco `<div data-ramo="...">` por vez (`pecuaria`, `safra`, `leite`, `elite`).
O celular ao lado do notebook é montado sozinho com as mesmas telas (`js/ui/mockup.js`): mude os dados só no HTML do notebook.
O GDR Pecuária é diferente: usa prints reais do app e do site, em `images/telas/` (modo claro, dados de exemplo). Cada tela tem três: `-computador` (1200×750), `-computador-estreito` (900×750, para quem abre o site no celular) e `-celular` (360×747). Mudou a tela no app? Troque os prints com o mesmo nome. Mudou o `css/mockup.css`? Aumente o número em `css/mockup.css?v=4` no `index.html`, para ninguém ver o estilo antigo guardado no navegador.
Cada bloco tem o tour com o notebook e a galeria "Um dia...". Mantenha 5 etapas em todos: assim a altura da página não muda na troca.
Quando um ramo for lançado, tire o "Em breve" do bloco dele e do card na seção Ramos.

## Animações

- Todas ficam dentro de `gsap.matchMedia()` em `js/main.js`, separadas em desktop e mobile.
- Com **prefers-reduced-motion** não há smooth scroll, pin, scrub nem parallax: tudo aparece estático.
- No mobile os segmentos e a galeria viram carrosséis com swipe nativo (sem pin).
- Para deixar uma animação mais lenta ou mais rápida: `ENTER` em `js/animations/core.js` (entradas) e `--slide` no CSS (tempo de cada destaque da galeria, padrão 6s).

## Extras

`apps-script-lista-de-espera.gs` é o script da antiga lista de espera (planilha). O formulário saiu da página, mas o script continua aqui para quando ele voltar.
