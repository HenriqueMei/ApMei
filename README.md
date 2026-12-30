# ApMei

Site modular em estilo **Apple Liquid Glass**, responsivo para celular, tablet/iPad e computador, pronto para publicar no **GitHub Pages**.

## Estrutura da pasta

Dentro de `ApMei/` existe apenas **uma única pasta**: `img/`.

- `index.html` — Tela principal (cartões botões **Complementos do AP** e **Gatos**, texto de boas-vindas e planta interativa `img/planta.png`)
- `complementos.html` — Itens gerais que não são fixos a um cômodo (casa inteligente, confortos, vaporizadores e varal)
- `gatos.html` — Lista dedicada para os gatos (nichos, arranhadores, brinquedos, mini robô e cabana)
- `cozinha.html`, `sala.html`, `varanda.html`, `quarto1.html`, `quarto2.html`, `banho1.html`, `banho2.html` — Uma página para cada cômodo da planta (e `areaservico.html` / `office.html` mantidos caso queira usar depois)
- `style.css` — Visual Liquid Glass, paleta azul-celeste, responsividade e animações
- `script.js` — Efeito de giro 3D para mostrar o Pix, modal de zoom do QR Code, brilho especular no hover e transições de página
- `img/` — Todas as imagens do site

## Padrão de nomes das fotos (`img/`)

- Foto principal: `ap.png`
- Planta limpa: `planta.png`
- QR Code padrão do Pix (verso de todos os cards): `pix.png`
- Cômodos únicos: `cozinha1.png`, `cozinha2.png`, `areaservico1.png`, `varanda1.png`, `sala1.png`, `office1.png`...
- Complementos e gatos: `complemento1.png`, `complemento2.png`... e `gato1.png`, `gato2.png`...
- Quartos e banheiros (numerados na frente):
  - **Mei (suíte / nº 1)**: `1quarto1.png`, `1quarto2.png`..., `1banheiro1.png`, `1banheiro2.png`...
  - **Visita (nº 2)**: `2quarto1.png`, `2quarto2.png`..., `2banheiro1.png`, `2banheiro2.png`...

## Recursos já prontos

- **100% responsivo automaticamente** para celular, tablet/iPad e computador (sem nenhuma barra seletora no site real).
- **Botão de tema claro / escuro** (ícone de lua/sol fixo no canto superior direito) que salva a escolha da pessoa no navegador.
- **Flip 3D para Pix**: clicar no item ou em `Presentear` gira o card e mostra `img/pix.png`; tocar no QR Code amplia ele na tela.

## Como editar rapidamente

1. **Texto da tela inicial**: edite o parágrafo dentro de `index.html`.
2. **Adicionar mais itens**: use o arquivo [EXEMPLOS-BLOCOS.html](EXEMPLOS-BLOCOS.html) (ou o bloco comentado no final de cada cômodo), copie e cole dentro de `.gifts-grid` e ajuste nome, marca, valor e número da imagem.
3. **Marcar um item como Presenteado / Comprado / Adquirido**: troque o card pelo **bloco 3** de [EXEMPLOS-BLOCOS.html](EXEMPLOS-BLOCOS.html) (adicionando a classe `gift-card--owned`, o carimbo `<span class="gift-stamp">Presenteado</span>` e o selo `<span class="gift-owned-badge">Presenteado</span>`). Ele fica com a faixa vermelha por cima e **não gira** para o Pix.
4. **Botão "Copiar chave Pix" (opcional)**: preencha `PIX_CONFIG.chave` e `PIX_CONFIG.nomeRecebedor` no topo do arquivo `script.js`. Se deixar vazio (`""`), somente o QR Code `img/pix.png` será exibido.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub e envie todos os arquivos da pasta `ApMei/`.
2. Vá em **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, selecione `main` e `/ (root)`, e salve.
