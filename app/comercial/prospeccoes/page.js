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
    "key": "empresaLead",
    "label": "Lead"
  },
  {
    "key": "canal",
    "label": "Canal"
  },
  {
    "key": "interesse",
    "label": "Interesse"
  },
  {
    "key": "etapa",
    "label": "Etapa",
    "type": "badge",
    "options": [
      "Novo contato",
      "Qualificado",
      "Orçamento enviado",
      "Negociação",
      "Ganho",
      "Perdido"
    ]
  },
  {
    "key": "probabilidade",
    "label": "Probabilidade",
    "type": "percent",
    "input": "number"
  },
  {
    "key": "responsavel",
    "label": "Responsável"
  }
];

export default function Page() {
  return <CrudPageClient title="Prospecções" description="Gerencie o pipeline comercial com CRUD real." storageKey="prospeccoes" columns={columns} initialData={seedData["prospeccoes"]} />;
}
