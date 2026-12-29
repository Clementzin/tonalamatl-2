import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import type { RumboId } from './engine/types';
import { ExplorarPage } from './pages/ExplorarPage';
import { GuardadosPage } from './pages/GuardadosPage';
import { HoyPage } from './pages/HoyPage';
import { MiTonalliPage } from './pages/MiTonalliPage';
import { TrecenaPage } from './pages/TrecenaPage';

export function App() {
  const [activeRumbo, setActiveRumbo] = useState<RumboId>('este');

  return (
    <Layout activeRumbo={activeRumbo}>
      <Routes>
        <Route path="/" element={<HoyPage onRumboChange={setActiveRumbo} />} />
        <Route path="/mi-tonalli" element={<MiTonalliPage onRumboChange={setActiveRumbo} />} />
        <Route path="/trecena" element={<TrecenaPage onRumboChange={setActiveRumbo} />} />
        <Route path="/explorar" element={<ExplorarPage />} />
        <Route path="/guardados" element={<GuardadosPage />} />
        <Route path="*" element={<HoyPage onRumboChange={setActiveRumbo} />} />
      </Routes>
    </Layout>
  );
}
