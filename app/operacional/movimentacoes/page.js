import CrudPageClient from '@/components/CrudPageClient';
import { seedData } from '@/data/seed';

const columns = [
  {
    "key": "data",
    "label": "Data",
    "type": "date",
    "input": "date"
  },
  {
    "key": "tipo",
    "label": "Tipo",
    "type": "badge",
    "options": [
      "Entrada",
      "Saída",
      "Ajuste"
    ]
  },
  {
    "key": "item",
    "label": "Item"
  },
  {
    "key": "documento",
    "label": "Documento"
  },
  {
    "key": "qtdKg",
    "label": "Qtd (Kg)",
    "type": "number",
    "input": "number"
  },
  {
    "key": "custoUnit",
    "label": "Custo Unit.",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "valor",
    "label": "Valor",
    "type": "currency",
    "input": "number"
  }
];

export default function Page() {
  return <CrudPageClient title="Mov. Estoque" description="Registre entradas e saídas de estoque." storageKey="movimentacoesEstoque" columns={columns} initialData={seedData["movimentacoesEstoque"]} />;
}
