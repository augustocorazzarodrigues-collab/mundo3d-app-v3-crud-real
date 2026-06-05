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
      "Receita",
      "Despesa"
    ]
  },
  {
    "key": "categoria",
    "label": "Categoria"
  },
  {
    "key": "descricao",
    "label": "Descrição"
  },
  {
    "key": "valor",
    "label": "Valor",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "centroCusto",
    "label": "Centro de Custo"
  },
  {
    "key": "formaPgto",
    "label": "Forma Pgto"
  },
  {
    "key": "status",
    "label": "Status",
    "type": "badge",
    "options": [
      "Pago",
      "Em aberto",
      "Atrasado"
    ]
  }
];

export default function Page() {
  return <CrudPageClient title="Financeiro" description="Controle de receitas e despesas com CRUD real." storageKey="financeiro" columns={columns} initialData={seedData["financeiro"]} />;
}
