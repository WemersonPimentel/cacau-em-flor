# Cacau em Flor — Vitrine

Vitrine pública da confeitaria artesanal **Cacau em Flor**, da Fernanda, em
Planaltina, Brasília — DF. É o site que os clientes abrem para ver o cardápio
com fotos e preços e fazer a encomenda direto pelo WhatsApp.

- 🌐 **Site no ar:** https://muse.ai/s/cacau-em-flor-vitrine-para-b6f2d419-xbp6xmxvn9xs50xd/HJJZPjA8FTurL329dx4xsV3K-RBHIfY-7waptaVjpEM
- 💼 **LinkedIn:** https://www.linkedin.com/in/wemerson-pimentel/
- 👤 **Projeto:** Wemerson Pimentel — estudante de Análise e Desenvolvimento
  de Sistemas (ADS)

## O que o site faz

- **Slide no topo** com 8 produtos em destaque, passando sozinho a cada
  4,5 segundos, com setas, bolinhas e suporte a arrastar com o dedo no
  celular: Bolo de amora e limão siciliano, Guirlanda de Brownie, Pudim,
  Pudim de Doce de Leite, Banoffe, Choco Caramel, Árvore de Brownie e
  Caixinha de brigadeiro.
- **Cardápio com 19 produtos ativos**, com foto real, descrição e preço, e
  filtro por categoria (Todas, Sobremesas, Bolos, Docinhos). Todos os cards
  têm o mesmo tamanho — foto, título, descrição e preço alinhados — em
  qualquer tela.
- **Informações Importantes (encomendas de Natal):** produção limitada,
  encomendas até 21/12 ou até atingir a produção máxima, retirada no local
  no dia 24/12 com horário agendado, sinal de 60% para confirmar o pedido
  (não reembolsável em caso de desistência), pagamento por Pix, dinheiro e
  cartão de débito ou crédito (crédito com acréscimo de 5%), e taxas de
  entrega conforme a localização. O botão “Fazer minha encomenda de Natal”
  abre o WhatsApp da Fernanda com a mensagem pronta.
- **Botões de WhatsApp** no cabeçalho (só a bolinha com o logo oficial), na
  seção de Natal e na seção de contato — todos abrem a conversa com a
  Fernanda no número (61) 99687-3535.
- **Contato e endereço:** Quadra 7, Conjunto H, Lote 06, Arapoanga,
  Planaltina — Brasília — DF, CEP 73368-576, com link “Ver no mapa”,
  Instagram [@cacauemflorr](https://instagram.com/cacauemflorr) e horário
  de funcionamento (segunda a sexta, 9h às 18h; sábado, 9h às 13h).
- **Funciona em qualquer tela:** a página foi pensada primeiro para o
  celular e para os navegadores internos do Facebook e do WhatsApp — não
  faz nenhuma requisição externa (nem Google Fonts): fontes, fotos e todo
  o conteúdo estão junto com a página, então ela abre de imediato, mesmo
  com internet lenta e mesmo sem JavaScript.

## Cardápio

| Produto | Categoria | Preço |
| --- | --- | --- |
| Bolo de amora e limão siciliano | Sobremesas | R$ 155,00 |
| Guirlanda de Brownie | Sobremesas | R$ 145,00 |
| Pudim | Sobremesas | R$ 90,00 |
| Pudim de Doce de Leite | Sobremesas | R$ 90,00 |
| Banoffe | Sobremesas | R$ 140,00 |
| Choco Caramel | Sobremesas | R$ 160,00 |
| Limão siciliano com amora | Bolos | R$ 58,00 |
| Cenoura com cobertura de chocolate | Bolos | R$ 48,00 |
| Chocolate com cobertura | Bolos | R$ 48,00 |
| Milho com goiabada | Bolos | R$ 55,00 |
| Milho com requeijão | Bolos | R$ 55,00 |
| Árvore de Brownie | Docinhos | R$ 18,00 |
| Caixinha de brigadeiro | Docinhos | R$ 15,00 |
| Brownie tradicional | Docinhos | R$ 18,00 |
| Brookie | Docinhos | R$ 22,00 |
| Cento de brigadeiro simples | Docinhos | R$ 190,00 |
| Cento de brigadeiros especiais | Docinhos | R$ 220,00 |
| Cento de mini brownie | Docinhos | R$ 150,00 |
| Cento de mini brownie com cobertura | Docinhos | R$ 190,00 |

> Os produtos **Cuca de banana (R$ 55,00)**, **Brownie com Nutella
> (R$ 22,00)** e **Brownie com doce de leite (R$ 22,00)** estão pausados no
> painel admin porque ainda não têm foto — por isso não aparecem na
> vitrine. Quando a foto de cada um estiver pronta, basta reativar o
> produto no painel e ele volta a aparecer.

## Linguagens e tecnologias

- **HTML5** — estrutura da página (`index.html`): cabeçalho, slide,
  Informações Importantes, cardápio, contato e rodapé.
- **CSS3** — toda a aparência (`assets/css/style.css`): cores da identidade
  visual em variáveis, layout responsivo (grade do cardápio, margens de
  segurança) e os ajustes para celular.
- **JavaScript** (puro, sem frameworks) — só duas interações
  (`assets/js/script.js`): o slide automático e o filtro do cardápio por
  categoria. Sem JavaScript a página continua mostrando todo o conteúdo.
- **Sem build, sem banco de dados, sem dependências externas.** As fontes
  (Baloo 2 e Nunito) e as fotos são arquivos do próprio repositório.

## Identidade visual

A identidade da Cacau em Flor foi preservada exatamente como a Fernanda
definiu — logo, cores e tipografia não foram alterados neste projeto.

- **Cores:** creme `#f0e5cc`, caramelo `#c99a68`, verde sálvia `#b8c188`,
  rosa salmão `#ee9596` e chocolate `#5a3421` (ver todas as variáveis em
  `:root` no arquivo `assets/css/style.css`).
- **Tipografia:** Baloo 2 nos títulos e Nunito nos textos, servidas a
  partir de `assets/fonts/` — nada de Google Fonts.
- **Logo:** fruto de cacau aberto com sementes, ao lado de uma flor e
  folhas, com a assinatura “Confeitaria Artesanal”.

## Estrutura de pastas

```text
cacau-em-flor/
├── index.html              # Página da vitrine (conteúdo, textos e preços)
├── assets/
│   ├── css/
│   │   └── style.css       # Toda a aparência: cores, layout, responsividade
│   ├── js/
│   │   └── script.js       # Slide automático + filtro do cardápio
│   ├── img/                # Logos e fotos reais dos produtos
│   │   ├── logo-cacau-em-flor.png
│   │   ├── logo-cacau-em-flor-creme.png
│   │   └── bolo-amora-limao-siciliano.jpg ... (19 fotos de produtos)
│   └── fonts/              # Baloo 2 e Nunito (arquivos .woff2 locais)
├── docs/
│   └── painel-admin.md     # Documentação do painel admin do site completo
├── .gitignore
└── README.md
```

## Como rodar localmente

Não precisa instalar nada. Basta abrir o arquivo `index.html` no navegador,
ou, para simular um servidor (recomendado), rodar na pasta do projeto:

```bash
# Python (já vem instalado na maioria dos sistemas)
python3 -m http.server 8000
# depois abra http://localhost:8000 no navegador
```

Para atualizar o cardápio, edite os cards em `index.html` (nome, descrição,
preço e foto em `assets/img/`). O catálogo desta vitrine é estático: quem
gerencia produtos, fotos e pausas no dia a dia é o painel admin do site
completo (ver abaixo).

## Painel admin — onde fica?

Além desta vitrine, existe o **site completo da Cacau em Flor, com painel
admin**: cadastro e edição de produtos e fotos, pausar/reativar produtos
(estilo iFood), carrinho e checkout com QR code do Pix, pedidos com alerta
sonoro no painel, e dashboard de vendas. O painel faz parte do site
completo, que é hospedado no Muse e só abre dentro dele — por isso o código
executável do painel **não está incluído neste repositório**. As
funcionalidades dele estão documentadas em
[`docs/painel-admin.md`](docs/painel-admin.md), com o fluxo de um pedido e
o modelo de dados, para quem quiser entender o projeto inteiro.

## Licença

Projeto pessoal da confeitaria Cacau em Flor. As fotos dos produtos e o
logotipo pertencem à confeitaria — não reutilizar sem autorização.
