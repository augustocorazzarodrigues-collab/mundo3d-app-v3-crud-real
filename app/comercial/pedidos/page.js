import CrudPageClient from '@/components/CrudPageClient';
import { seedData } from '@/data/seed';

const columns = [
  {
    "key": "dataPedido",
    "label": "Data",
    "type": "date",
    "input": "date"
  },
  {
    "key": "cliente",
    "label": "Cliente"
  },
  {
    "key": "produto",
    "label": "Produto"
  },
  {
    "key": "descricao",
    "label": "Descrição",
    "input": "textarea"
  },
  {
    "key": "canal",
    "label": "Canal"
  },
  {
    "key": "qtd",
    "label": "Qtd",
    "type": "number",
    "input": "number"
  },
  {
    "key": "precoUnit",
    "label": "Preço Unit.",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "receitaBruta",
    "label": "Receita",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "custoUnit",
    "label": "Custo Unit.",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "custoTotal",
    "label": "Custo Total",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "lucro",
    "label": "Lucro",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "margem",
    "label": "Margem",
    "type": "percent",
    "input": "number"
  },
  {
    "key": "dataPrometida",
    "label": "Data Prometida",
    "type": "date",
    "input": "date"
  },
  {
    "key": "status",
    "label": "Status",
    "type": "badge",
    "options": [
      "Orçado",
      "Aprovado",
      "Em produção",
      "Faturado",
      "Entregue",
      "Cancelado"
    ]
  },
  {
    "key": "numeroOp",
    "label": "Nº OP"
  }
];

export default function Page() {
  return <CrudPageClient title="Pedidos" description="Cadastre, edite e exclua pedidos com reflexo nos dashboards." storageKey="pedidos" columns={columns} initialData={seedData["pedidos"]} />;
}
