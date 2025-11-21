import React, { useEffect, useState, useRef } from 'react'
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { getLecturas, removeLectura } from '../services/LecturasService';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';

function LecturasTable({ data = null }) {
  const [rows, setRows] = useState(data ?? []);
  const toast = useRef(null);

  useEffect(() => {
    if (data && Array.isArray(data)) {
      setRows(data);
      return;
    }
    const stored = getLecturas() || [];
    setRows(stored);
  }, [data]);

  const handleDelete = (row) => {
    removeLectura(row);
    const updated = getLecturas();
    setRows(updated || []);
    if (toast.current) {
      toast.current.show({ severity: 'info', summary: 'Eliminado', detail: 'Lectura eliminada correctamente', life: 3000 });
    }
  }

  const actionBody = (rowData) => (
    <Button icon="pi pi-trash" className="p-button-sm p-button-danger" onClick={() => handleDelete(rowData)} />
  );

  const fechaBody = (row) => {
    if (!row || !row.fechaLectura) return '';
    try {
      return new Date(row.fechaLectura).toLocaleString();
    } catch (e) {
      return String(row.fechaLectura);
    }
  }

  const valorBody = (row) => {
    if (!row) return '';
    const val = row.valor ?? '';
    const tipo = (row.tipoMedida || '').toLowerCase();
    const unit = tipo === 'kilowatts' || tipo === 'kilowatts' || tipo === 'kilowatts' || tipo === 'kilowatts' ? 'kW' : (tipo === 'watts' ? 'W' : (tipo === 'temperatura' ? 'C' : ''));
    if (!unit) {
      if (tipo === 'kilowatts' || tipo === 'kilowatts') {
      }
    }
    return `${val} ${unit}`.trim();
  }

  const medidorBody = (row) => row && row.tipoMedidor ? row.tipoMedidor.name : '';

  const direccionBody = (row) => <div dangerouslySetInnerHTML={{ __html: row?.direccion || '' }} />;

  return (
    <div className="card">
      <Toast ref={toast} />
      <DataTable value={rows} tableStyle={{ minWidth: '50rem' }}>
        <Column field="fechaLectura" header="Fecha" body={fechaBody} sortable sortField="fechaLectura"></Column>
        <Column field="tipoMedidor" header="Medidor" body={medidorBody}></Column>
        <Column field="direccion" header="Dirección" body={direccionBody}></Column>
        <Column field="valor" header="Valor" body={valorBody}></Column>
        <Column field="tipoMedida" header="Tipo de medida"></Column>
        <Column header="Acción" body={actionBody} style={{ width: '6rem' }}></Column>
      </DataTable>
    </div>
  )
}

export default LecturasTable
