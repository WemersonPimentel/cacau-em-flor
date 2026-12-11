# Painel admin — site completo da Cacau em Flor

> **Observação importante:** o painel admin faz parte do **site completo**
> da Cacau em Flor, que é hospedado no Muse e só abre dentro dele — por
> isso o código executável do painel **não está incluído neste
> repositório**. Este documento descreve o que o painel faz, como funciona
> o fluxo de um pedido e como os dados são organizados, para que o projeto
> possa ser entendido (e apresentado) por completo. A vitrine pública, com
> o código em HTML, CSS e JavaScript, está na raiz do repositório
> (`index.html` + `assets/`).

## O que é o site completo

O site completo é a versão com pedidos online da Cacau em Flor: o cliente
monta o carrinho, finaliza a compra e paga; a Fernanda acompanha tudo no
painel admin. A vitrine deste repositório é a versão pública e estática
desse mesmo projeto — mesmo cardápio, mesmas fotos, mesma identidade
visual — sem carrinho e sem painel.

## Funcionalidades do painel admin

### Produtos

- **Cadastrar e editar produtos:** nome, descrição, preço, categoria
  (Bolos, Docinhos, Sobremesas) e foto. A foto pode ser enviada ou
  trocada direto no painel.
- **Pausar / reativar produtos (estilo iFood):** um produto pausado some
  do site na hora e não pode ser pedido, sem apagar o cadastro. Serve para
  produtos sem foto e para produtos esgotados. Reativar traz o produto de
  volta exatamente como estava. Hoje estão pausados: Cuca de banana
  (R$ 55,00), Brownie com Nutella (R$ 22,00) e Brownie com doce de leite
  (R$ 22,00) — os três ainda sem foto.
- **Filtros da lista:** Todos, No site, Pausados e Sem foto, para achar
  rapidinho o que precisa de atenção.

### Pedidos

- **Carrinho e checkout:** o cliente escolhe quantidades, informa nome,
  telefone/WhatsApp, entrega ou retirada, endereço (se for entrega), data
  desejada e observação, e escolhe o pagamento: Pix, cartão de crédito,
  cartão de débito ou dinheiro.
- **Pix com QR code:** o checkout gera o QR code e o código copia e cola
  a partir da chave Pix configurada no painel.
- **Cartão:** na entrega, na retirada ou por link de pagamento.
- **Tela de confirmação:** mostra só o número do pedido e o resumo, com
  botões para pedir alteração ou cancelar pelo WhatsApp.
- **Alerta sonoro de pedido novo:** quando um pedido chega, o painel toca
  um alerta, mostra o banner “Novo pedido recebido!” e marca o pedido como
  não visto na aba Pedidos. O painel verifica pedidos novos a cada 5
  segundos, com botão para ligar/desligar o som e testar o som — pensado
  para a produção, quando não dá para ficar olhando a tela.
- **Status do pedido:** Novo → Confirmado → Entregue / Cancelado. Marcar
  como Entregue registra a venda automaticamente; voltar o status remove
  a venda.

### Vendas e dashboard

- **Visão geral:** faturamento, quantidade de vendas, ticket médio, gráfico
  de vendas por dia e produtos mais vendidos.
- **Aba Vendas:** histórico de vendas registradas (inclusive vendas
  avulsas lançadas manualmente no painel).

### Slide da Home e configurações

- **Slide da Home:** trocar as fotos do slide, mudar a ordem, editar a
  legenda e ver a prévia de cada foto. O slide passa sozinho a cada
  4,5 segundos.
- **Configurações do site:** número do WhatsApp, Instagram, endereço,
  horário de funcionamento, formas de pagamento, chave Pix e texto
  “sobre”.

## Fluxo de um pedido (ponta a ponta)

```text
1. Cliente abre o site e vê o cardápio (só produtos ativos, com foto e preço).
2. Cliente clica em "Adicionar" nos produtos e monta o carrinho.
3. No checkout, informa os dados, escolhe entrega/retirada e o pagamento.
   - Pix: vê o QR code gerado a partir da chave Pix configurada.
   - Cartão: paga na entrega/retirada ou por link.
   - Dinheiro: paga na entrega/retirada.
4. Cliente clica em "Finalizar compra" e fica na tela de pedido confirmado,
   com o número do pedido, o resumo e o total.
5. O painel admin toca o alerta sonoro, mostra "Novo pedido recebido!" e
   marca o pedido como não visto.
6. A Fernanda confirma o pedido no painel (status: Confirmado) e combina
   os detalhes com o cliente pelo WhatsApp, se precisar.
7. Na entrega/retirada, marca como Entregue — e a venda entra no dashboard.
```

## Modelo de dados

### Produto

| Campo | Tipo | Observação |
| --- | --- | --- |
| id | número | identificador do produto |
| name | texto | ex.: “Guirlanda de Brownie” |
| description | texto | ingredientes, peso ou porções |
| price | número | em reais (ex.: 145.00) |
| category | texto | Bolos, Docinhos ou Sobremesas |
| active | sim/não | `false` = pausado (fora do site, sem apagar) |
| imageUrl | texto | foto do produto; sem foto, usa ilustração |
| sortOrder | número | ordem de exibição no cardápio |

### Pedido

| Campo | Tipo | Observação |
| --- | --- | --- |
| id | número | número do pedido mostrado ao cliente |
| items | lista | produtos, quantidades e preços do momento do pedido |
| total | número | soma dos itens |
| status | texto | novo, confirmado, entregue ou cancelado |
| paymentMethod | texto | Pix, cartão de crédito, cartão de débito ou dinheiro |
| customerName / customerPhone | texto | nome e WhatsApp do cliente |
| deliveryType | texto | entrega ou retirada |
| address | texto | só quando é entrega |
| desiredDate / note | texto | data desejada e observação do cliente |

### Venda

Gerada automaticamente quando um pedido é marcado como Entregue (e
removida se o pedido voltar para outro status). Também é possível lançar
vendas avulsas no painel. Guarda os itens vendidos, o valor e a data,
para o dashboard calcular faturamento, ticket médio e mais vendidos.

### Slide

| Campo | Observação |
| --- | --- |
| id | identificador da foto do slide |
| imageUrl | foto enviada no painel |
| caption | título exibido sobre a foto (ex.: “Guirlanda de Brownie”) |
| sortOrder | ordem de exibição no slide |

### Configurações do site

WhatsApp da loja, Instagram, endereço, horário de funcionamento, formas
de pagamento aceitas, chave Pix e texto “sobre” exibido na página.

## Relação com a vitrine deste repositório

| | Vitrine (este repositório) | Site completo (Muse) |
| --- | --- | --- |
| Cardápio com fotos e preços | Sim | Sim |
| Filtros por categoria | Sim | Sim |
| Slide com 8 produtos | Sim | Sim |
| Pedidos pelo WhatsApp | Sim (botões) | Sim |
| Carrinho e checkout com Pix | Não | Sim |
| Painel admin (produtos, pedidos, vendas) | Não | Sim |
| Alerta sonoro de pedido novo | Não | Sim |
| Link público | Sim | Não (só abre no Muse) |

A vitrine é, portanto, a versão pública do projeto; o painel admin é a
parte de gestão, documentada aqui. Os dois compartilham o mesmo catálogo:
19 produtos ativos hoje, 3 pausados aguardando foto.
