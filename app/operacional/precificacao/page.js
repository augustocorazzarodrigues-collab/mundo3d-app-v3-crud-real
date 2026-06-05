import CrudPageClient from '@/components/CrudPageClient';
import { seedData } from '@/data/seed';

const columns = [
  {
    "key": "produto",
    "label": "Produto"
  },
  {
    "key": "maquina",
    "label": "Máquina"
  },
  {
    "key": "peso",
    "label": "Peso (g)",
    "type": "number",
    "input": "number"
  },
  {
    "key": "tempo",
    "label": "Tempo (h)",
    "type": "number",
    "input": "number"
  },
  {
    "key": "custoTotal",
    "label": "Custo Total",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "precoSugerido",
    "label": "Preço Sugerido",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "precoPraticado",
    "label": "Preço Praticado",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "lucroUnit",
    "label": "Lucro Unit.",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "margemReal",
    "label": "Margem Real",
    "type": "percent",
    "input": "number"
  },
  {
    "key": "statusPreco",
    "label": "Status",
    "type": "badge",
    "options": [
      "OK",
      "REVISAR PREÇO",
      "ABAIXO DO CUSTO"
    ]
  }
];

export default function Page() {
  return <CrudPageClient title="Precificação" description="Edite preços, custos e margem real diretamente no app." storageKey="precificacao" columns={columns} initialData={seedData["precificacao"]} />;
}
