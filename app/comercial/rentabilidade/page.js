import CrudPageClient from '@/components/CrudPageClient';
import { seedData } from '@/data/seed';

const columns = [
  {
    "key": "cliente",
    "label": "Cliente"
  },
  {
    "key": "qtdPedidos",
    "label": "Qtd Pedidos",
    "type": "number",
    "input": "number"
  },
  {
    "key": "receitaTotal",
    "label": "Receita Total",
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
    "key": "lucroTotal",
    "label": "Lucro Total",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "margemMedia",
    "label": "Margem Média",
    "type": "percent",
    "input": "number"
  },
  {
    "key": "ticketMedio",
    "label": "Ticket Médio",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "classificacao",
    "label": "Classificação",
    "type": "badge",
    "options": [
      "ALTA RENTABILIDADE",
      "MÉDIA RENTABILIDADE",
      "BAIXA RENTABILIDADE"
    ]
  }
];

export default function Page() {
  return <CrudPageClient title="Rentabilidade Clientes" description="Cadastre ou ajuste a rentabilidade da carteira." storageKey="rentabilidadeClientes" columns={columns} initialData={seedData["rentabilidadeClientes"]} />;
}
