import CrudPageClient from '@/components/CrudPageClient';
import { seedData } from '@/data/seed';

const columns = [
  {
    "key": "cliente",
    "label": "Cliente"
  },
  {
    "key": "contato",
    "label": "Contato"
  },
  {
    "key": "telefone",
    "label": "Telefone"
  },
  {
    "key": "email",
    "label": "E-mail"
  },
  {
    "key": "cidade",
    "label": "Cidade"
  },
  {
    "key": "uf",
    "label": "UF"
  },
  {
    "key": "status",
    "label": "Status",
    "type": "badge",
    "options": [
      "Ativo",
      "Prospect",
      "VIP"
    ]
  },
  {
    "key": "origem",
    "label": "Origem"
  }
];

export default function Page() {
  return <CrudPageClient title="Clientes" description="Cadastro e manutenção da base comercial." storageKey="clientes" columns={columns} initialData={seedData["clientes"]} />;
}
