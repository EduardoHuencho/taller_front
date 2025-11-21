import LecturasForm from '../components/LecturasForm';
import { createLectura } from '../services/LecturasService';
import { Toast } from 'primereact/toast';
import { useRef } from 'react';

function LecturasContainer() {
  const toast = useRef(null);

  const handleCreateLectura = (lectura) => {
    createLectura(lectura);
    if (toast.current) toast.current.show({ severity: 'success', summary: 'Éxito', detail: 'Lectura registrada correctamente', life: 3000 });
  }

  const showErrors = (errors) => {
    const detail = Array.isArray(errors) ? errors.join('. ') : String(errors);
    if (toast.current) toast.current.show({ severity: 'error', summary: 'Errores en el formulario', detail, life: 5000 });
  }

  return (
    <>
      <Toast ref={toast} />
      <div className="row">
        <div className="col">
          <LecturasForm onCreateLectura={handleCreateLectura} showErrors={showErrors}></LecturasForm>
        </div>
      </div>
    </>
  )
}

export default LecturasContainer
