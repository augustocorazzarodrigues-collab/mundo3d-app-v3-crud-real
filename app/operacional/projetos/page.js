import CrudPageClient from '@/components/CrudPageClient';
import { seedData } from '@/data/seed';

const columns = [
  {
    "key": "codigo",
    "label": "Código"
  },
  {
    "key": "projeto",
    "label": "Projeto"
  },
  {
    "key": "categoria",
    "label": "Categoria"
  },
  {
    "key": "responsavel",
    "label": "Responsável"
  },
  {
    "key": "prazo",
    "label": "Prazo",
    "type": "date",
    "input": "date"
  },
  {
    "key": "status",
    "label": "Status",
    "type": "badge",
    "options": [
      "Planejado",
      "Em andamento",
      "Aguardando",
      "Concluído",
      "Cancelado"
    ]
  },
  {
    "key": "prioridade",
    "label": "Prioridade",
    "type": "badge",
    "options": [
      "Alta",
      "Média",
      "Baixa"
    ]
  },
  {
    "key": "percentualConcluido",
    "label": "% Concluído",
    "type": "percent",
    "input": "number"
  }
];

export default function Page() {
  return <CrudPageClient title="Projetos" description="Controle de projetos, prioridades e prazos." storageKey="projetos" columns={columns} initialData={seedData["projetos"]} />;
}
