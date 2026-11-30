import Card from '../Card/Card'
import Button from '../Button/Button'
import Badge from '../Badge/Badge'
import { formatarDinheiro } from '../../data/produtos'

export default function ProdutoCard({ produto, quantidade, onAdicionar }) {
  return (
    <Card>
      <div aria-hidden="true" className="mb-5 grid h-28 place-items-center rounded-lg border border-rose-500/10 bg-gradient-to-br from-rose-950 to-zinc-950 font-display text-5xl text-rose-300">{produto.simbolo}</div>
      <Badge variant="neutral">{produto.categoria}</Badge>
      <h2 className="mt-4 font-display text-xl font-semibold">{produto.nome}</h2>
      <p className="mt-2 min-h-10 text-xs text-zinc-400">{produto.descricao}</p>
      <p className="my-5 text-2xl font-semibold">{formatarDinheiro(produto.precoCentavos)}</p>
      <Button className="w-full" aria-label={`Adicionar ${produto.nome}`} onClick={() => onAdicionar(produto)}>{quantidade > 0 ? `Adicionar mais · ${quantidade} no carrinho` : '+ Adicionar ao carrinho'}</Button>
    </Card>
  )
}
