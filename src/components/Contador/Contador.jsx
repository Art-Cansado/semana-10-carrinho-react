import { useState } from 'react'
import Button from '../Button/Button'

export default function Contador() {
  const [contador, setContador] = useState(0)
  return (
    <section aria-labelledby="titulo-contador" className="mb-8 flex flex-wrap items-center justify-between gap-5 rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <div><h2 id="titulo-contador" className="font-display font-semibold">Laboratório de estado</h2><p className="mt-1 text-xs text-zinc-400">Cada clique atualiza o estado e a interface.</p></div>
      <div className="flex items-center gap-4"><Button size="sm" variant="secondary" aria-label="Diminuir contador" onClick={() => setContador((atual) => atual - 1)}>−</Button><output aria-live="polite" className="min-w-8 text-center font-display text-2xl">{contador}</output><Button size="sm" aria-label="Aumentar contador" onClick={() => setContador((atual) => atual + 1)}>+</Button><Button size="sm" variant="secondary" onClick={() => setContador(0)}>Zerar</Button></div>
    </section>
  )
}
