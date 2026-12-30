# ApMei

Site modular em estilo **Apple Liquid Glass**, responsivo para celular, tablet/iPad e computador, pronto para publicar no **GitHub Pages**.

## Estrutura da pasta

- **Raiz (`ApMei/`)**:
  - `index.html` — Tela principal (cartões **Complementos do AP** e **Gatos**, texto de boas-vindas e planta interativa `img/planta.png`)
  - `EXEMPLO-BLOCO.html` — Exemplo comentado para adicionar um novo item disponível
  - `EXEMPLO-BLOCO-ESGOTADO.html` — Exemplo para marcar um item como **Presenteado / Comprado / Adquirido** (com carimbo vermelho e sem girar para o Pix)
  - `README.md` — Este guia rápido
- **`html/`** — Páginas dos cômodos (`cozinha.html`, `sala.html`, `varanda.html`, `quarto1.html`, `quarto2.html`, `banho1.html`, `banho2.html`, `complementos.html`, `gatos.html`, além de `areaservico.html` e `office.html`)
- **`css/`** — `style.css` (visual Liquid Glass, tema claro/escuro e responsividade)
- **`js/`** — `script.js` (flip 3D para o Pix, modal de zoom do QR Code, alternância de tema e transições)
- **`img/`** — Todas as imagens do site

## Padrão de nomes das fotos (`img/`)

- Planta: `planta.png`
- QR Code padrão do Pix (verso de todos os cards): `pix.png`
- Cômodos únicos: `cozinha1.png`, `cozinha2.png`, `sala1.png`, `varanda1.png`...
- Complementos e gatos: `complemento1.png`, `complemento2.png`... e `gato1.png`, `gato2.png`...
- Quartos e banheiros (numerados na frente):
  - **Mei (suíte / nº 1)**: `1quarto1.png`, `1quarto2.png`..., `1banheiro1.png`, `1banheiro2.png`...
  - **Visita (nº 2)**: `2quarto1.png`, `2quarto2.png`..., `2banheiro1.png`, `2banheiro2.png`...

> Como as páginas dos cômodos ficam dentro de `html/`, o caminho das imagens dentro delas usa **`../img/...`**.

## Como editar rapidamente

1. **Texto da tela inicial**: edite o parágrafo dentro de `index.html`.
2. **Adicionar mais itens**: copie um bloco de `EXEMPLO-BLOCO.html`, cole dentro de `<section class="gifts-grid">` na página do cômodo em `html/` e ajuste nome, marca, valor e imagem.
3. **Marcar um item como Presenteado / Comprado / Adquirido**: substitua o card pelo modelo de `EXEMPLO-BLOCO-ESGOTADO.html`. Ele fica com a faixa vermelha por cima e **não gira** para o Pix.
4. **Botão "Copiar chave Pix" (opcional)**: preencha `PIX_CONFIG.chave` e `PIX_CONFIG.nomeRecebedor` no topo de `js/script.js`. Se deixar vazio (`""`), somente o QR Code `img/pix.png` será exibido.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub e envie todos os arquivos e pastas de `ApMei/`.
2. Vá em **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, selecione `main` e `/ (root)`, e salve.
