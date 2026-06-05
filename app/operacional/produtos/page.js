import CrudPageClient from '@/components/CrudPageClient';
import { seedData } from '@/data/seed';

const columns = [
  {
    "key": "sku",
    "label": "SKU"
  },
  {
    "key": "produto",
    "label": "Produto"
  },
  {
    "key": "categoria",
    "label": "Categoria"
  },
  {
    "key": "material",
    "label": "Material"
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
    "key": "custoMaterial",
    "label": "Custo Material",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "precoBase",
    "label": "Preço Base",
    "type": "currency",
    "input": "number"
  },
  {
    "key": "status",
    "label": "Status",
    "type": "badge",
    "options": [
      "Ativo",
      "Inativo"
    ]
  }
];

export default function Page() {
  return <CrudPageClient title="Produtos" description="Cadastro, edição e exclusão de produtos diretamente no app." storageKey="produtos" columns={columns} initialData={seedData["produtos"]} />;
}
