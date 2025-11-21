import LecturasContainer from './containers/LecturasContainer';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { Menubar } from 'primereact/menubar';
import LecturasTable from './components/LecturasTable';

function App() {
  const AppInner = () => {
    const navigate = useNavigate();

    const items = [
      {
        label: 'Registrar',
        icon: 'pi pi-plus',
        command: () => navigate('/')
      },
      {
        label: 'Mediciones',
        icon: 'pi pi-list',
        command: () => navigate('/mediciones')
      }
    ];

    return (
      <div>
        <Menubar model={items} />

        <div style={{ padding: 12 }}>
          <Routes>
            <Route path="/" element={<LecturasContainer />} />
            <Route path="/mediciones" element={<LecturasTable />} />
          </Routes>
        </div>
      </div>
    );
  };

  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  );
}

export default App
