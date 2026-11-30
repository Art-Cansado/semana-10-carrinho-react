export const produtos = [
  { id: 'caderno', nome: 'Caderno pontilhado', descricao: 'Ideias, esquemas e próximos projetos.', precoCentavos: 2490, simbolo: 'Aa', categoria: 'Papelaria' },
  { id: 'caneca', nome: 'Caneca Dev', descricao: 'Uma pausa entre uma linha e outra.', precoCentavos: 3990, simbolo: '{ }', categoria: 'Acessórios' },
  { id: 'mousepad', nome: 'Mousepad preto', descricao: 'Mais espaço para criar e programar.', precoCentavos: 5990, simbolo: '↗', categoria: 'Setup' },
]
export function formatarDinheiro(centavos) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(centavos / 100)
}
