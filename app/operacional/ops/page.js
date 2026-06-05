import CrudPageClient from '@/components/CrudPageClient';
import { seedData } from '@/data/seed';

const columns = [
  {
    "key": "numero",
    "label": "Nº OP"
  },
  {
    "key": "dataAbertura",
    "label": "Data Abertura",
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
    "key": "qtd",
    "label": "Qtd",
    "type": "number",
    "input": "number"
  },
  {
    "key": "tempoPrev",
    "label": "Tempo Prev. (h)",
    "type": "number",
    "input": "number"
  },
  {
    "key": "materialPrev",
    "label": "Material Prev. (g)",
    "type": "number",
    "input": "number"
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
      "Planejada",
      "Em andamento",
      "Aguardando",
      "Concluída",
      "Atrasada",
      "Cancelada"
    ]
  }
];

export default function Page() {
  return <CrudPageClient title="Ordens Produção" description="Abra, edite e atualize ordens de produção." storageKey="ordensProducao" columns={columns} initialData={seedData["ordensProducao"]} />;
}
