import CrudPageClient from '@/components/CrudPageClient';
import { seedData } from '@/data/seed';

const columns = [
  {
    "key": "maquina",
    "label": "Máquina"
  },
  {
    "key": "modelo",
    "label": "Modelo"
  },
  {
    "key": "areaUtil",
    "label": "Área Útil"
  },
  {
    "key": "materialCompativel",
    "label": "Material Compatível"
  },
  {
    "key": "status",
    "label": "Status",
    "type": "badge",
    "options": [
      "Disponível",
      "Em produção",
      "Manutenção",
      "Parada"
    ]
  },
  {
    "key": "horasUso",
    "label": "Horas de Uso",
    "type": "number",
    "input": "number"
  },
  {
    "key": "proximaManutencao",
    "label": "Próx. Manutenção",
    "type": "number",
    "input": "number"
  },
  {
    "key": "potencia",
    "label": "Potência (W)",
    "type": "number",
    "input": "number"
  },
  {
    "key": "custoHora",
    "label": "Custo Hora",
    "type": "currency",
    "input": "number"
  }
];

export default function Page() {
  return <CrudPageClient title="Máquinas" description="Gerencie o parque de impressoras com cadastro, edição e exclusão." storageKey="maquinas" columns={columns} initialData={seedData["maquinas"]} />;
}
