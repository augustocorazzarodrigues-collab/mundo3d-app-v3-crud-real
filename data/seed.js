export const seedData = {
  "produtos": [
    {
      "id": 1,
      "sku": "SKU-001",
      "produto": "Quadro (P)",
      "categoria": "Personalizado",
      "material": "Variável",
      "peso": 150,
      "tempo": 10,
      "custoMaterial": 15,
      "precoBase": 70,
      "status": "Ativo"
    },
    {
      "id": 2,
      "sku": "SKU-002",
      "produto": "Chaveiro Bola giratória FIFA",
      "categoria": "Chaveiro",
      "material": "PLA",
      "peso": 17.5,
      "tempo": 1.61,
      "custoMaterial": 1.75,
      "precoBase": 9,
      "status": "Ativo"
    },
    {
      "id": 3,
      "sku": "SKU-003",
      "produto": "Caixinha da copa",
      "categoria": "Porta figurinhas",
      "material": "PLA",
      "peso": 103.7,
      "tempo": 4.08,
      "custoMaterial": 10.37,
      "precoBase": 45,
      "status": "Ativo"
    },
    {
      "id": 4,
      "sku": "SKU-004",
      "produto": "Boneco (P)",
      "categoria": "Personalizado",
      "material": "Variável",
      "peso": 100,
      "tempo": 10,
      "custoMaterial": 10,
      "precoBase": 170,
      "status": "Ativo"
    }
  ],
  "maquinas": [
    {
      "id": 1,
      "maquina": "Impressora 01",
      "modelo": "Bambu A1 mini",
      "areaUtil": "180x180x180",
      "materialCompativel": "PLA/PETG",
      "status": "Disponível",
      "horasUso": 500,
      "proximaManutencao": 600,
      "potencia": 80,
      "custoHora": 0.08
    },
    {
      "id": 2,
      "maquina": "Impressora 02",
      "modelo": "Bambu A1 Combo",
      "areaUtil": "256x256x256",
      "materialCompativel": "PLA/PETG",
      "status": "Disponível",
      "horasUso": 500,
      "proximaManutencao": 600,
      "potencia": 100,
      "custoHora": 0.1
    },
    {
      "id": 3,
      "maquina": "Impressora 03",
      "modelo": "Creality Ender 3",
      "areaUtil": "220x220x250",
      "materialCompativel": "PLA/PETG",
      "status": "Disponível",
      "horasUso": 250,
      "proximaManutencao": 300,
      "potencia": 160,
      "custoHora": 0.16
    }
  ],
  "estoque": [
    {
      "id": 1,
      "codigo": "MAT-001",
      "item": "PLA velvet Branco",
      "unidade": "KG",
      "saldoAtual": 2,
      "estoqueMinimo": 2,
      "custoUnit": 100,
      "statusEstoque": "REPOR"
    },
    {
      "id": 2,
      "codigo": "MAT-002",
      "item": "PETG Branco",
      "unidade": "KG",
      "saldoAtual": 0,
      "estoqueMinimo": 2,
      "custoUnit": 80,
      "statusEstoque": "SEM ESTOQUE"
    },
    {
      "id": 3,
      "codigo": "MAT-003",
      "item": "PETG Cinza",
      "unidade": "KG",
      "saldoAtual": 1,
      "estoqueMinimo": 2,
      "custoUnit": 80,
      "statusEstoque": "REPOR"
    }
  ],
  "movimentacoesEstoque": [
    {
      "id": 1,
      "data": "2026-06-05",
      "tipo": "Entrada",
      "item": "PLA V-silk Dourado",
      "documento": "M.L 04/06/2026",
      "qtdKg": 1,
      "custoUnit": 140,
      "valor": 140
    },
    {
      "id": 2,
      "data": "2026-06-05",
      "tipo": "Entrada",
      "item": "PLA V-silk Verde",
      "documento": "M.L 04/06/2026",
      "qtdKg": 1,
      "custoUnit": 177,
      "valor": 177
    }
  ],
  "ordensProducao": [
    {
      "id": 1,
      "numero": "OP-001",
      "dataAbertura": "2026-06-04",
      "cliente": "Bruno alencar",
      "produto": "Quadro (P)",
      "qtd": 1,
      "tempoPrev": 10,
      "materialPrev": 150,
      "prazo": "2026-06-10",
      "status": "Planejada"
    },
    {
      "id": 2,
      "numero": "OP-002",
      "dataAbertura": "2026-06-04",
      "cliente": "Bruno alencar",
      "produto": "Boneco (P)",
      "qtd": 1,
      "tempoPrev": 10,
      "materialPrev": 100,
      "prazo": "2026-06-10",
      "status": "Planejada"
    },
    {
      "id": 3,
      "numero": "OP-003",
      "dataAbertura": "2026-06-04",
      "cliente": "Barba KBB",
      "produto": "Quadro (P)",
      "qtd": 2,
      "tempoPrev": 10,
      "materialPrev": 150,
      "prazo": "2026-06-08",
      "status": "Planejada"
    },
    {
      "id": 4,
      "numero": "OP-004",
      "dataAbertura": "2026-06-04",
      "cliente": "Sérgio KBB",
      "produto": "Caixinha da copa",
      "qtd": 1,
      "tempoPrev": 4.08,
      "materialPrev": 103.7,
      "prazo": "2026-06-08",
      "status": "Planejada"
    }
  ],
  "projetos": [
    {
      "id": 1,
      "codigo": "PRJ-001",
      "projeto": "Protetor mata corrente CRF250F",
      "categoria": "Novo produto",
      "responsavel": "Augusto",
      "prazo": "2026-07-04",
      "status": "Em andamento",
      "prioridade": "Alta",
      "percentualConcluido": 0
    },
    {
      "id": 2,
      "codigo": "PRJ-002",
      "projeto": "Criar carimbo da marca Mundo 3D",
      "categoria": "Melhoria interna",
      "responsavel": "Augusto",
      "prazo": "2026-06-25",
      "status": "Aguardando",
      "prioridade": "Alta",
      "percentualConcluido": 0
    },
    {
      "id": 3,
      "codigo": "PRJ-003",
      "projeto": "Nome mesclado de decoração",
      "categoria": "Novo produto",
      "responsavel": "Augusto",
      "prazo": "2026-06-25",
      "status": "Planejado",
      "prioridade": "Média",
      "percentualConcluido": 0
    }
  ],
  "precificacao": [
    {
      "id": 1,
      "produto": "Quadro (P)",
      "maquina": "Impressora 02",
      "peso": 150,
      "tempo": 10,
      "custoTotal": 18.95,
      "precoSugerido": 37.9,
      "precoPraticado": 70,
      "lucroUnit": 51.05,
      "margemReal": 0.7293,
      "statusPreco": "OK"
    },
    {
      "id": 2,
      "produto": "Boneco (P)",
      "maquina": "Impressora 01",
      "peso": 100,
      "tempo": 10,
      "custoTotal": 14.916,
      "precoSugerido": 29.832,
      "precoPraticado": 170,
      "lucroUnit": 155.084,
      "margemReal": 0.9123,
      "statusPreco": "OK"
    },
    {
      "id": 3,
      "produto": "Chaveiro Bola giratória FIFA",
      "maquina": "Impressora 01",
      "peso": 17.5,
      "tempo": 1.61,
      "custoTotal": 4.401276,
      "precoSugerido": 8.802552,
      "precoPraticado": 9,
      "lucroUnit": 4.598724,
      "margemReal": 0.511,
      "statusPreco": "OK"
    },
    {
      "id": 4,
      "produto": "Caixinha da copa",
      "maquina": "Impressora 02",
      "peso": 103.7,
      "tempo": 4.08,
      "custoTotal": 14.48216,
      "precoSugerido": 28.96432,
      "precoPraticado": 45,
      "lucroUnit": 30.51784,
      "margemReal": 0.6782,
      "statusPreco": "OK"
    }
  ],
  "clientes": [
    {
      "id": 1,
      "cliente": "Cliente Alpha",
      "contato": "João",
      "telefone": "11999999999",
      "email": "alpha@email.com",
      "cidade": "São Paulo",
      "uf": "SP",
      "status": "Ativo",
      "origem": "Instagram"
    },
    {
      "id": 2,
      "cliente": "Cliente Beta",
      "contato": "Maria",
      "telefone": "11988888888",
      "email": "beta@email.com",
      "cidade": "Jundiaí",
      "uf": "SP",
      "status": "Prospect",
      "origem": "Feira"
    },
    {
      "id": 3,
      "cliente": "Cliente Gamma",
      "contato": "Carlos",
      "telefone": "11977777777",
      "email": "gamma@email.com",
      "cidade": "Campinas",
      "uf": "SP",
      "status": "VIP",
      "origem": "Indicação"
    }
  ],
  "prospeccoes": [
    {
      "id": 1,
      "data": "2026-06-02",
      "empresaLead": "Empresa Delta",
      "canal": "Instagram",
      "interesse": "Peças decorativas",
      "etapa": "Qualificado",
      "probabilidade": 0.5,
      "responsavel": "Willian"
    },
    {
      "id": 2,
      "data": "2026-06-03",
      "empresaLead": "Loja Epsilon",
      "canal": "Indicação",
      "interesse": "Display PDV",
      "etapa": "Orçamento enviado",
      "probabilidade": 0.7,
      "responsavel": "Thais"
    },
    {
      "id": 3,
      "data": "2026-06-03",
      "empresaLead": "Arquiteta Zeta",
      "canal": "WhatsApp",
      "interesse": "Maquete",
      "etapa": "Novo contato",
      "probabilidade": 0.2,
      "responsavel": "Willian"
    }
  ],
  "cartilhaClientes": [
    {
      "id": 1,
      "cliente": "Cliente Alpha",
      "segmento": "E-commerce",
      "nivel": "A",
      "ticketMedio": 350,
      "ultimaCompra": "2026-05-05",
      "frequenciaCompra": "Mensal",
      "produtoInteresse": "Acessórios"
    },
    {
      "id": 2,
      "cliente": "Cliente Gamma",
      "segmento": "Corporativo",
      "nivel": "VIP",
      "ticketMedio": 1200,
      "ultimaCompra": "2026-05-20",
      "frequenciaCompra": "Quinzenal",
      "produtoInteresse": "Peças técnicas"
    }
  ],
  "rentabilidadeClientes": [
    {
      "id": 1,
      "cliente": "Cliente Alpha",
      "qtdPedidos": 1,
      "receitaTotal": 90,
      "custoTotal": 18.95,
      "lucroTotal": 71.05,
      "margemMedia": 0.7894,
      "ticketMedio": 90,
      "classificacao": "BAIXA RENTABILIDADE"
    },
    {
      "id": 2,
      "cliente": "Cliente Beta",
      "qtdPedidos": 0,
      "receitaTotal": 0,
      "custoTotal": 0,
      "lucroTotal": 0,
      "margemMedia": 0,
      "ticketMedio": 0,
      "classificacao": "BAIXA RENTABILIDADE"
    }
  ],
  "financeiro": [
    {
      "id": 1,
      "data": "2026-06-04",
      "tipo": "Despesa",
      "categoria": "Material",
      "descricao": "Compra PLA V-silk Dourado",
      "valor": 140,
      "centroCusto": "Estoque",
      "formaPgto": "Pix",
      "status": "Pago"
    },
    {
      "id": 2,
      "data": "2026-06-04",
      "tipo": "Despesa",
      "categoria": "Material",
      "descricao": "Compra PLA V-silk Verde",
      "valor": 177,
      "centroCusto": "Estoque",
      "formaPgto": "Pix",
      "status": "Pago"
    }
  ]
};
