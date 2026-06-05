export function currency(value){return new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(Number(value||0))}
export function percent(value){return new Intl.NumberFormat('pt-BR',{style:'percent',minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(value||0))}
export function dateBR(value){if(!value)return '-';const d=new Date(value);if(Number.isNaN(d.getTime()))return String(value);return d.toLocaleDateString('pt-BR')}
