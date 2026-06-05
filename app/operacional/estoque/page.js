import CrudPageClient from '@/components/CrudPageClient';
import { seedData } from '@/data/seed';

const columns = [
  {
    "key": "codigo",
    "label": "Código"
  },
  {
    "key": "item",
    "label": "Item / Material"
  },
  {
    "key": "unidade",
    "label": "Unidade",
    "options": [
      "KG",
      "UN"
    ]
  },
  {
    "key": "saldoAtual",
    "label": "Saldo Atual",
    "type": "number",
    "input": "number"
  },
  {
    "key": "estoqueMinimo",
    "label": "Estoque Mínimo",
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
    "key": "statusEstoque",
    "label": "Status",
    "type": "badge",
    "options": [
      "REPOR",
      "SEM ESTOQUE",
      "OK"
    ]
  }
];

export default function Page() {
  return <CrudPageClient title="Estoque" description="Cadastre e ajuste itens de estoque diretamente no app." storageKey="estoque" columns={columns} initialData={seedData["estoque"]} />;
}
