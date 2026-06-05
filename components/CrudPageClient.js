'use client';
import {useMemo, useState} from 'react';
import PageHeader from '@/components/PageHeader';
import DataTable from '@/components/DataTable';
import { useCrudStore } from '@/lib/useCrudStore';

function normalizeInput(type, value){
  if(type === 'number' || type === 'currency' || type === 'percent') return value === '' ? '' : Number(value);
  return value;
}

export default function CrudPageClient({ title, description, storageKey, columns, initialData }) {
  const { data, addItem, updateItem, deleteItem, resetData } = useCrudStore(storageKey, initialData);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({});

  const formFields = useMemo(() => columns.filter((c) => c.editable !== false && c.key !== 'id'), [columns]);

  function openCreate() {
    setEditingId('new');
    const next = {};
    formFields.forEach((f) => next[f.key] = '');
    setForm(next);
  }

  function openEdit(row) {
    setEditingId(row.id);
    const next = {};
    formFields.forEach((f) => next[f.key] = row[f.key] ?? '');
    setForm(next);
  }

  function onChange(key, type, value) {
    setForm((prev) => ({ ...prev, [key]: normalizeInput(type, value) }));
  }

  function onSubmit(e) {
    e.preventDefault();
    if (editingId === 'new') {
      addItem(form);
    } else {
      updateItem(editingId, form);
    }
    setEditingId(null);
    setForm({});
  }

  return (
    <>
      <PageHeader eyebrow="CRUD Real" title={title} description={description} />

      <div className="panel">
        <div className="panelHeader">
          <span>Gerenciamento</span>
          <div className="crudActions">
            <button className="btn primary" onClick={openCreate}>Novo registro</button>
            <button className="btn" onClick={resetData}>Restaurar dados iniciais</button>
          </div>
        </div>
        <div className="panelBody">
          <div className="hint">Nesta V3, os dados ficam salvos no navegador usando localStorage. Você já pode cadastrar, editar e excluir direto no app.</div>

          {(editingId !== null) && (
            <form className="drawer" onSubmit={onSubmit}>
              <div className="formGrid">
                {formFields.map((field) => (
                  <div className="field" key={field.key}>
                    <label>{field.label}</label>
                    {field.input === 'textarea' ? (
                      <textarea value={form[field.key] ?? ''} onChange={(e) => onChange(field.key, field.type, e.target.value)} />
                    ) : field.options ? (
                      <select value={form[field.key] ?? ''} onChange={(e) => onChange(field.key, field.type, e.target.value)}>
                        <option value="">Selecione...</option>
                        {field.options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                    ) : (
                      <input type={field.input || 'text'} value={form[field.key] ?? ''} onChange={(e) => onChange(field.key, field.type, e.target.value)} />
                    )}
                  </div>
                ))}
              </div>
              <div className="crudActions" style={{marginTop: 16}}>
                <button type="submit" className="btn primary">Salvar</button>
                <button type="button" className="btn" onClick={() => { setEditingId(null); setForm({}); }}>Cancelar</button>
              </div>
            </form>
          )}
        </div>
      </div>

      <DataTable
        columns={columns}
        rows={data}
        actions={(row) => (
          <div className="crudActions">
            <button className="btn" onClick={() => openEdit(row)}>Editar</button>
            <button className="btn danger" onClick={() => deleteItem(row.id)}>Excluir</button>
          </div>
        )}
      />
    </>
  );
}
