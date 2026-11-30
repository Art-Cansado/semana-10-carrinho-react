import { useState } from 'react'
import Frame from './components/Frame/Frame'
import Contador from './components/Contador/Contador'
import ProdutoCard from './components/ProdutoCard/ProdutoCard'
import Carrinho from './components/Carrinho/Carrinho'
import Checkout from './components/Checkout/Checkout'
import { produtos, formatarDinheiro } from './data/produtos'

export default function App() {
  const [carrinho, setCarrinho] = useState([])
  const total = carrinho.reduce((soma, item) => soma + item.precoCentavos * item.quantidade, 0)

  function adicionar(produto) {
    setCarrinho((atual) => atual.some((item) => item.id === produto.id)
      ? atual.map((item) => item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item)
      : [...atual, { ...produto, quantidade: 1 }])
  }

  function remover(id) {
    setCarrinho((atual) => atual.map((item) => item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item).filter((item) => item.quantidade > 0))
  }

  function finalizar() {
    const totalDoPedido = formatarDinheiro(total)
    setCarrinho([])
    return totalDoPedido
  }

  return (
    <Frame semana="10" titulo="Seu próximo setup começa aqui." descricao="Uma pequena loja para praticar eventos, estado e atualização imutável. Adicione produtos e acompanhe seu pedido em tempo real.">
      <Contador />
      <div className="grid items-start gap-6 lg:grid-cols-[1.65fr_1fr]">
        <section aria-label="Produtos disponíveis" className="grid gap-4 sm:grid-cols-3">{produtos.map((produto) => <ProdutoCard key={produto.id} produto={produto} quantidade={carrinho.find((item) => item.id === produto.id)?.quantidade ?? 0} onAdicionar={adicionar} />)}</section>
        <div><div aria-live="polite"><Carrinho itens={carrinho} total={total} onRemover={remover} onLimpar={() => setCarrinho([])} /></div><Checkout temItens={carrinho.length > 0} onFinalizar={finalizar} /></div>
      </div>
    </Frame>
  )
}
