import React, { useState } from 'react'
import { Calendar } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';
import { Editor } from 'primereact/editor';
import { InputNumber } from 'primereact/inputnumber';
import { RadioButton } from "primereact/radiobutton";
import { useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';

function LecturasForm({ onCreateLectura = ()=>{}, showErrors = ()=>{} }) {
    const navigate = useNavigate();

    const [fechaLectura, setFechaLectura] = useState(null);
    const [tipoMedidor, setTipoMedidor] = useState(null);
    const medidores = [
        { name: '01' },
        { name: '02' },
        { name: '03' },
        { name: '04' },
        { name: '05' },
        { name: '06' },
        { name: '07' },
        { name: '08' },
        { name: '09' },
        { name: '10' }
    ];

    const [direccion, setDireccion] = useState('');
    const [valor, setValor] = useState(1);
    const [tipoMedida, setTipoMedida] = useState('');

    const validate = () => {
        const errors = [];

        if (!fechaLectura) errors.push('La fecha y hora es requerida');
        if (!tipoMedidor) errors.push('Seleccione un medidor');

        const textDireccion = (direccion || '').replace(/<[^>]*>/g, '').trim();
        if (!textDireccion) errors.push('La dirección es requerida');

        if (typeof valor !== 'number' || isNaN(valor) || valor <= 0) errors.push('Ingrese un valor numérico mayor a 0');
        if (!tipoMedida) errors.push('Seleccione el tipo de medida');

        if (errors.length > 0) {
            showErrors(errors);
            return false;
        }

        return true;
    }

    const handleClick = () => {
        if (!validate()) return;

        const lecturaObject = {
            fechaLectura,
            tipoMedidor,
            direccion,
            valor,
            tipoMedida
        }
        onCreateLectura(lecturaObject);
        navigate('/mediciones');
    }

    return (
        <div className="container p-3">
            <div className="border rounded p-4" style={{ background: '#ffffff' }}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h1 className="mb-0">Registrar Lectura</h1>
                </div>

                <form onSubmit={(e) => e.preventDefault()}>
                    <div className="row g-3">
                        <div className="col-12 col-md-6">
                            <label className="form-label">Fecha y hora</label>
                            <Calendar value={fechaLectura} onChange={(e) => setFechaLectura(e.value)} showTime hourFormat="24" className="w-100 mt-2" />
                        </div>

                        <div className="col-12 col-md-6">
                            <label className="form-label">Medidor</label>
                            <Dropdown value={tipoMedidor} onChange={(e) => setTipoMedidor(e.value)} options={medidores} optionLabel="name" 
                                                placeholder="Seleccione el medidor" className="w-100 mt-2" />
                        </div>

                        <div className="col-12 mt-5">
                            <label className="form-label">Dirección</label>
                            <Editor className="mt-3" value={direccion} onTextChange={(e) => setDireccion(e.htmlValue)} style={{ height: '220px', borderRadius: 4 }} />
                        </div>

                        <div className="col-12 col-md-4 mt-5">
                            <label className="form-label">Valor</label>
                            <InputNumber inputId="minmax-buttons" value={valor} onValueChange={(e) => setValor(e.value)} mode="decimal" showButtons min={0.001} max={100} className="w-100 mt-3" />
                        </div>

                        <div className="col-12 col-md-8 mt-5">
                            <label className="form-label d-block">Tipo de medida</label>
                            <div className="d-flex gap-3 align-items-center mt-3">
                                <div>
                                    <RadioButton inputId="tipomedida1" name="medicion" value="KiloWatts" onChange={(e) => setTipoMedida(e.value)} checked={tipoMedida === 'KiloWatts'} />
                                    <label htmlFor="tipomedida1" className="ms-2">KiloWatts</label>
                                </div>
                                <div>
                                    <RadioButton inputId="tipomedida12" name="medicion" value="Watts" onChange={(e) => setTipoMedida(e.value)} checked={tipoMedida === 'Watts'} />
                                    <label htmlFor="tipomedida12" className="ms-2">Watts</label>
                                </div>
                                <div>
                                    <RadioButton inputId="tipomedida13" name="medicion" value="Temperatura" onChange={(e) => setTipoMedida(e.value)} checked={tipoMedida === 'Temperatura'} />
                                    <label htmlFor="tipomedida13" className="ms-2">Temperatura</label>
                                </div>
                            </div>
                        </div>

                        <div className="col-12 d-flex gap-2 mt-5">
                            <Button type="button" label="Guardar" className="p-button-primary" onClick={handleClick}/>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default LecturasForm
