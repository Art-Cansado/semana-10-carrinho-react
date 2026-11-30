import { useState } from 'react'
import Input from '../Input/Input'
import Button from '../Button/Button'
import Alert from '../Alert/Alert'

export default function Checkout({ temItens, onFinalizar }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')
  const [confirmacao, setConfirmacao] = useState('')

  function enviar(event) {
    event.preventDefault()
    setConfirmacao('')
    if (!nome.trim()) { setErro('Informe seu nome para continuar.'); return }
    setErro('')
    if (!temItens) return
    const total = onFinalizar()
    setConfirmacao(`Pedido de demonstração confirmado para ${nome.trim()}. Total: ${total}. Nenhuma cobrança foi realizada.`)
    setNome('')
  }

  return (
    <section className="mt-5 rounded-xl border border-zinc-800 bg-zinc-900 p-6" aria-labelledby="titulo-checkout">
      <h2 id="titulo-checkout" className="mb-4 font-display text-xl font-semibold">Finalizar pedido</h2>
      <form noValidate onSubmit={enviar} className="space-y-4"><Input label="Nome completo" autoComplete="name" value={nome} error={erro} onChange={(event) => { setNome(event.target.value); if (event.target.value.trim()) setErro(''); setConfirmacao('') }} placeholder="Digite seu nome" /><Button type="submit" disabled={!temItens} className="w-full">Confirmar pedido</Button><p className="text-xs text-zinc-500">Compra demonstrativa, sem pagamento ou envio de dados.</p></form>
      <div className="mt-4">{confirmacao && <Alert>{confirmacao}</Alert>}</div>
    </section>
  )
}
