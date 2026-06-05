'use client';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import MetricBars from '@/components/MetricBars';
import { currency, percent } from '@/lib/utils';
import { useCrudStore } from '@/lib/useCrudStore';

export function DashboardHomeClient({ seed }) {
  const { data: pedidos } = useCrudStore('pedidos', seed.pedidos);
  const { data: ops } = useCrudStore('ordensProducao', seed.ordensProducao);
  const { data: leads } = useCrudStore('prospeccoes', seed.prospeccoes);

  const receita = pedidos.reduce((s, i) => s + (Number(i.receitaBruta) || 0), 0);
  const lucro = pedidos.reduce((s, i) => s + (Number(i.lucro) || 0), 0);
  const opsAbertas = ops.filter((i) => i.status && i.status !== 'Concluída').length;
  const leadsAbertos = leads.filter((i) => !['Ganho','Perdido'].includes(i.etapa)).length;

  return (
    <>
      <PageHeader eyebrow="Versão V3" title="Início" description="Tela inicial da V3 com dados já refletindo o que você cadastrar e editar no CRUD do navegador." />
      <div className="cards">
        <StatCard title="Receita" value={currency(receita)} subtitle="Pedidos cadastrados" variant="success" icon="R$"/>
        <StatCard title="Lucro" value={currency(lucro)} subtitle="Resultado estimado" variant="warning" icon="↗"/>
        <StatCard title="OPs Abertas" value={opsAbertas} subtitle="Produção pendente" variant="info" icon="OP"/>
        <StatCard title="Leads Abertos" value={leadsAbertos} subtitle="Pipeline comercial" variant="danger" icon="L"/>
      </div>
    </>
  );
}

export function DashboardGeralClient({ seed }) {
  const { data: pedidos } = useCrudStore('pedidos', seed.pedidos);
  const { data: ops } = useCrudStore('ordensProducao', seed.ordensProducao);
  const { data: leads } = useCrudStore('prospeccoes', seed.prospeccoes);
  const receita = pedidos.reduce((s, i) => s + (Number(i.receitaBruta) || 0), 0);
  const lucro = pedidos.reduce((s, i) => s + (Number(i.lucro) || 0), 0);
  const opsAbertas = ops.filter((i) => i.status && i.status !== 'Concluída').length;
  const leadsAbertos = leads.filter((i) => !['Ganho','Perdido'].includes(i.etapa)).length;
  const pedidosStatus=['Aprovado','Em produção','Entregue','Cancelado'].map(status=>({label:status,value:pedidos.filter(i=>i.status===status).length,color:status==='Cancelado'?'red':status==='Entregue'?'green':status==='Em produção'?'yellow':'blue'}));
  const pipeline=['Novo contato','Qualificado','Orçamento enviado','Negociação'].map(etapa=>({label:etapa,value:leads.filter(i=>i.etapa===etapa).length,color:etapa==='Negociação'?'purple':'blue'}));
  const operacao=['Planejada','Em andamento','Aguardando','Concluída'].map(status=>({label:status,value:ops.filter(i=>i.status===status).length,color:status==='Concluída'?'green':status==='Aguardando'?'yellow':'blue'}));
  return <><PageHeader eyebrow="Visão Executiva" title="Dashboard Geral" description="Aqui os indicadores já reagem ao que você cadastrar, editar ou excluir no CRUD."/><div className="cards"><StatCard title="Receita" value={currency(receita)} subtitle="Total vendido" variant="success" icon="R$"/><StatCard title="Lucro" value={currency(lucro)} subtitle="Resultado estimado" variant="warning" icon="↗"/><StatCard title="OPs Abertas" value={opsAbertas} subtitle="Backlog operacional" variant="info" icon="OP"/><StatCard title="Leads Abertos" value={leadsAbertos} subtitle="Pipeline comercial" variant="danger" icon="L"/></div><div className="gridThree"><MetricBars title="Pedidos" subtitle="Fluxo comercial" rows={pedidosStatus}/><MetricBars title="Pipeline Comercial" subtitle="Leads por etapa" rows={pipeline} color="purple"/><MetricBars title="Operação" subtitle="Status da produção" rows={operacao}/></div></>;
}

export function DashboardOperacionalClient({ seed }) {
  const { data: ops } = useCrudStore('ordensProducao', seed.ordensProducao);
  const { data: maquinas } = useCrudStore('maquinas', seed.maquinas);
  const { data: estoque } = useCrudStore('estoque', seed.estoque);
  const { data: projetos } = useCrudStore('projetos', seed.projetos);
  const { data: precificacao } = useCrudStore('precificacao', seed.precificacao);
  const opsEmAberto = ops.filter((i) => i.status && i.status !== 'Concluída').length;
  const maquinasEmProducao = maquinas.filter((i) => i.status === 'Em produção').length;
  const itensParaRepor = estoque.filter((i) => ['REPOR','SEM ESTOQUE'].includes(i.statusEstoque)).length;
  const projetosAbertos = projetos.filter((i) => i.status && i.status !== 'Concluído').length;
  const valorEstoque = estoque.reduce((s, i) => s + ((Number(i.saldoAtual)||0) * (Number(i.custoUnit)||0)), 0);
  const opStatus=['Planejada','Em andamento','Aguardando','Concluída','Atrasada','Cancelada'].map(status=>({label:status,value:ops.filter(i=>i.status===status).length,color:status==='Concluída'?'green':status==='Atrasada'?'red':status==='Aguardando'?'yellow':'blue'}));
  const maquinaStatus=['Disponível','Em produção','Manutenção','Parada'].map(status=>({label:status,value:maquinas.filter(i=>i.status===status).length,color:status==='Disponível'?'green':status==='Em produção'?'blue':status==='Manutenção'?'red':'yellow'}));
  const projetosResumo=['Planejado','Em andamento','Aguardando','Concluído','Cancelado'].map(status=>({label:status,value:projetos.filter(i=>i.status===status).length,color:status==='Concluído'?'green':status==='Aguardando'?'yellow':'purple'}));
  const precificacaoResumo=['OK','REVISAR PREÇO','ABAIXO DO CUSTO'].map(status=>({label:status,value:precificacao.filter(i=>i.statusPreco===status).length,color:status==='OK'?'green':status==='REVISAR PREÇO'?'yellow':'red'}));
  return <><PageHeader eyebrow="Operação" title="Dashboard Operacional" description="Leitura rápida da operação baseada nos dados que você editar no app."/><div className="cards"><StatCard title="OPs em Aberto" value={opsEmAberto} subtitle="Carga atual" variant="info" icon="🏭"/><StatCard title="Máquinas em Produção" value={maquinasEmProducao} subtitle="Parque rodando" variant="warning" icon="🖨️"/><StatCard title="Itens p/ Repor" value={itensParaRepor} subtitle="Materiais críticos" variant="danger" icon="⚠"/><StatCard title="Projetos Abertos" value={projetosAbertos} subtitle="Desenvolvimentos ativos" variant="purple" icon="🧩"/></div><div className="gridTwo"><MetricBars title="OPs por Status" subtitle="Onde está a carga da operação" rows={opStatus}/><MetricBars title="Máquinas por Status" subtitle="Disponibilidade das impressoras" rows={maquinaStatus} color="green"/></div><div className="gridTwo"><div className="panel"><div className="panelHeader"><span>Estoque</span><small>Criticidade e valor imobilizado</small></div><div className="panelBody"><div className="cards" style={{marginBottom:0}}><StatCard title="Sem Estoque" value={estoque.filter(i=>i.statusEstoque==='SEM ESTOQUE').length} variant="danger" icon="0"/><StatCard title="Para Repor" value={estoque.filter(i=>i.statusEstoque==='REPOR').length} variant="warning" icon="↺"/><StatCard title="Valor em Estoque" value={currency(valorEstoque)} variant="info" icon="R$"/></div></div></div><MetricBars title="Projetos" subtitle="Distribuição dos projetos" rows={projetosResumo} color="purple"/></div><MetricBars title="Precificação" subtitle="Saúde do preço praticado" rows={precificacaoResumo} color="green"/></>;
}

export function DashboardComercialClient({ seed }) {
  const { data: pedidos } = useCrudStore('pedidos', seed.pedidos);
  const { data: leads } = useCrudStore('prospeccoes', seed.prospeccoes);
  const { data: clientes } = useCrudStore('clientes', seed.clientes);
  const { data: financeiro } = useCrudStore('financeiro', seed.financeiro);
  const { data: rent } = useCrudStore('rentabilidadeClientes', seed.rentabilidadeClientes);
  const receitaBruta = pedidos.reduce((s, i) => s + (Number(i.receitaBruta)||0), 0);
  const lucroEstimado = pedidos.reduce((s, i) => s + (Number(i.lucro)||0), 0);
  const margemMedia = pedidos.length ? pedidos.reduce((s, i) => s + (Number(i.margem)||0), 0) / pedidos.length : 0;
  const leadsAbertos = leads.filter((i) => !['Ganho','Perdido'].includes(i.etapa)).length;
  const receitas = financeiro.filter((i) => i.tipo === 'Receita').reduce((s, i) => s + (Number(i.valor)||0), 0);
  const despesas = financeiro.filter((i) => i.tipo === 'Despesa').reduce((s, i) => s + (Number(i.valor)||0), 0);
  const pedidosStatus=['Orçado','Aprovado','Em produção','Faturado','Entregue','Cancelado'].map(status=>({label:status,value:pedidos.filter(i=>i.status===status).length,color:status==='Entregue'?'green':status==='Cancelado'?'red':status==='Aprovado'?'blue':'yellow'}));
  const funil=['Novo contato','Qualificado','Orçamento enviado','Negociação','Ganho','Perdido'].map(etapa=>({label:etapa,value:leads.filter(i=>i.etapa===etapa).length,color:etapa==='Ganho'?'green':etapa==='Perdido'?'red':etapa==='Negociação'?'purple':'blue'}));
  const rentRows=[{label:'Alta rentabilidade',value:rent.filter(i=>i.classificacao==='ALTA RENTABILIDADE').length,color:'green'},{label:'Média rentabilidade',value:rent.filter(i=>i.classificacao==='MÉDIA RENTABILIDADE').length,color:'yellow'},{label:'Baixa rentabilidade',value:rent.filter(i=>i.classificacao==='BAIXA RENTABILIDADE').length,color:'red'}];
  const carteira=[{label:'Clientes ativos',value:clientes.filter(i=>i.status==='Ativo').length,color:'green'},{label:'Clientes VIP',value:clientes.filter(i=>i.status==='VIP').length,color:'purple'},{label:'Prospects',value:clientes.filter(i=>i.status==='Prospect').length,color:'yellow'}];
  return <><PageHeader eyebrow="Comercial" title="Dashboard Comercial" description="Indicadores comerciais reagindo aos seus cadastros e alterações."/><div className="cards"><StatCard title="Receita Bruta" value={currency(receitaBruta)} subtitle="Volume de vendas" variant="success" icon="R$"/><StatCard title="Lucro Estimado" value={currency(lucroEstimado)} subtitle="Resultado dos pedidos" variant="warning" icon="↗"/><StatCard title="Margem Média" value={percent(margemMedia)} subtitle="Qualidade das vendas" variant="info" icon="%"/><StatCard title="Leads Abertos" value={leadsAbertos} subtitle="Oportunidades em andamento" variant="danger" icon="🎯"/></div><div className="gridTwo"><MetricBars title="Pedidos por Status" subtitle="Situação do fluxo de vendas" rows={pedidosStatus}/><MetricBars title="Funil de Prospecção" subtitle="Pipeline comercial" rows={funil} color="purple"/></div><div className="gridTwo"><MetricBars title="Rentabilidade de Clientes" subtitle="Distribuição da carteira por retorno" rows={rentRows} color="green"/><MetricBars title="Carteira / Clientes" subtitle="Base atual de clientes e prospects" rows={carteira} color="purple"/></div><div className="cards"><StatCard title="Receitas" value={currency(receitas)} subtitle="Entradas no financeiro" variant="success" icon="+"/><StatCard title="Despesas" value={currency(despesas)} subtitle="Saídas registradas" variant="danger" icon="-"/><StatCard title="Saldo" value={currency(receitas-despesas)} subtitle="Resultado líquido" variant={receitas-despesas>=0?'success':'danger'} icon="Σ"/></div></>;
}
