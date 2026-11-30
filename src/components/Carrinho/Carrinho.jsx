import Button from '../Button/Button'
import { formatarDinheiro } from '../../data/produtos'

export default function Carrinho({ itens, total, onRemover, onLimpar }) {
  return (
    <section aria-labelledby="titulo-carrinho" className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
      <div className="mb-5 flex items-center justify-between gap-4"><h2 id="titulo-carrinho" className="font-display text-xl font-semibold">Seu carrinho</h2><span className="text-xs text-zinc-400">{itens.reduce((soma, item) => soma + item.quantidade, 0)} itens</span></div>
      {itens.length === 0 ? <p className="py-6 text-sm text-zinc-400">Seu carrinho está vazio. Escolha um produto para começar.</p> : <ul className="divide-y divide-zinc-800">{itens.map((item) => <li key={item.id} className="flex items-center justify-between gap-3 py-4"><div><p className="text-sm font-medium">{item.nome}</p><p className="mt-1 text-xs text-zinc-400">{item.quantidade} × {formatarDinheiro(item.precoCentavos)}</p></div><Button size="sm" variant="danger" aria-label={`Remover uma unidade de ${item.nome}`} onClick={() => onRemover(item.id)}>− 1</Button></li>)}</ul>}
      <div className="mt-4 flex justify-between border-t border-zinc-800 pt-5 font-semibold"><span>Total</span><output aria-label="Total do carrinho">{formatarDinheiro(total)}</output></div>
      {itens.length > 0 && <div className="mt-4"><Button size="sm" variant="secondary" onClick={onLimpar}>Esvaziar carrinho</Button></div>}
    </section>
  )
}
