# Entregável 3 — Semana 10

**Repositório:** [https://github.com/Art-Cansado/semana-10-carrinho-react](https://github.com/Art-Cansado/semana-10-carrinho-react)

Desenvolvimento de Interfaces Dinâmicas e Reativas — Interatividade e useState.

Loja demonstrativa com contador, catálogo, carrinho e checkout. Autor: Arthur Gabriel. React, Vite e Tailwind CSS 3.4.17.

## Executar

Node.js 22.12+ ou 24 LTS: `npm ci`, depois `npm run dev`. Verificações: `npm run lint` e `npm run build`. Prévia: `npm run preview`.

## Implementação

- Contador: estado independente, botões de aumentar, diminuir e zerar.
- App: guarda o array do carrinho; usa atualizações funcionais, spread, map e filter, sem alterar o array anterior.
- ProdutoCard: apresenta produtos e feedback no botão com a quantidade no carrinho.
- Carrinho: recebe dados e callbacks; permite remover uma unidade ou esvaziar tudo.
- Checkout: guarda nome, erro e confirmação. Nome vazio ou composto só de espaços exibe borda vermelha e mensagem associada ao campo. Não permite confirmar um carrinho vazio.
- Valores são armazenados em centavos inteiros; o total é derivado com reduce e exibido em BRL.

Os componentes ficam em `src/components` e o catálogo em `src/data`. O checkout é uma simulação local: não cobra, não envia dados e não cria pedidos em servidor. O carrinho reinicia ao recarregar.

## Teste manual

1. Aumente, diminua e zere o contador.
2. Adicione o mesmo produto duas vezes: a quantidade e o total devem atualizar.
3. Adicione outro produto e remova unidades até um item desaparecer.
4. Com produtos no carrinho, confirme com nome vazio ou só espaços: veja a validação.
5. Digite um nome, confirme e confira a mensagem com o total; o carrinho deve ficar vazio.
6. Confira o layout em desktop e celular.

## Reflexão

**Por que não devemos mutar o estado diretamente (ex: carrinho.push(item)) e qual a importância do spread operator ([...carrinho, item]) no React?**

O estado deve ser tratado como um retrato dos dados de uma renderização. push altera o array existente e não chama a função atualizadora. Mesmo passar o mesmo array alterado ao setter pode fazer o React ignorar a atualização, pois a referência continua igual. Além disso, a mutação altera dados compartilhados com renderizações anteriores.

O spread cria um novo array: `setCarrinho(atual => [...atual, novoItem])`. A nova referência permite ao React reconhecer a atualização e preserva o array anterior. A forma funcional usa o estado mais recente, inclusive quando atualizações são agrupadas. A cópia é superficial: para atualizar a quantidade de um objeto, também criamos outro objeto com `{ ...item, quantidade: item.quantidade + 1 }`. Para remover, filter produz um novo array.

## Referência

[React — Updating Arrays in State](https://react.dev/learn/updating-arrays-in-state)
