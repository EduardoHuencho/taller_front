const localKey = "lectura_list_data";

const createLectura = (lectura) => {
    let lista = [];
    const data = localStorage.getItem(localKey);
    if (data != null) {
        lista = JSON.parse(data);
    }
    lista = [...lista, lectura];
    localStorage.setItem(localKey, JSON.stringify(lista));
}

const getLecturas = () => {
    const data = localStorage.getItem(localKey);
    if (data != null) {
        return JSON.parse(data);
    }
    return [];
}

const deleteAllLecturas = () => {
    localStorage.removeItem(localKey);
}

const removeLectura = (lectura) => {
    const lista = getLecturas();
    const filtered = lista.filter(l => !(String(l.fechaLectura) === String(lectura.fechaLectura)
        && (l.tipoMedidor?.name || '') === (lectura.tipoMedidor?.name || '')
        && (l.direccion || '') === (lectura.direccion || '')
        && Number(l.valor) === Number(lectura.valor)
        && (l.tipoMedida || '') === (lectura.tipoMedida || '')));
    localStorage.setItem(localKey, JSON.stringify(filtered));
}

export { createLectura, getLecturas, deleteAllLecturas, removeLectura };