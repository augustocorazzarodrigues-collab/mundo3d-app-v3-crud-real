import CrudPageClient from '@/components/CrudPageClient';
import { seedData } from '@/data/seed';

const columns = [
  {
    "key": "cliente",
    "label": "Cliente"
  },
  {
    "key": "segmento",
    "label": "Segmento"
  },
  {
    "key": "nivel",
    "label": "Nível",
    "type": "badge",
    "options": [
      "A",
      "B",
      "VIP"
    ]
  },
  {
    "key": "ticketMedio",
    "label": "Ticket Médio",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "ultimaCompra",
    "label": "Última Compra",
    "type": "date",
    "input": "date"
  },
  {
    "key": "frequenciaCompra",
    "label": "Frequência"
  },
  {
    "key": "produtoInteresse",
    "label": "Produto de Interesse"
  }
];

export default function Page() {
  return <CrudPageClient title="Cartilha Clientes" description="Perfis de cliente com ticket médio e frequência." storageKey="cartilhaClientes" columns={columns} initialData={seedData["cartilhaClientes"]} />;
}
