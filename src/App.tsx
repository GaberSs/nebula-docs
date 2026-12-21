import { useEffect } from 'react';
import { HashRouter, Route, Routes, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { useDocs, applyTheme } from '@/store';
import { DocsLayout } from '@/components/DocsLayout';
import Overview from '@/pages/Overview';
import Installation from '@/pages/Installation';
import Colors from '@/pages/Colors';
import Typography from '@/pages/Typography';
import Accents from '@/pages/Accents';
import Buttons from '@/pages/components/Buttons';
import Forms from '@/pages/components/Forms';
import DataDisplay from '@/pages/components/DataDisplay';
import Feedback from '@/pages/components/Feedback';
import Overlays from '@/pages/components/Overlays';

function ThemeManager() {
  const { theme, accent } = useDocs();
  useEffect(() => { applyTheme(theme, accent); }, [theme, accent]);
  return null;
}

export default function App() {
  const theme = useDocs((s) => s.theme);
  return (
    <HashRouter>
      <ThemeManager />
      <Toaster theme={theme} position="bottom-right" richColors />
      <Routes>
        <Route element={<DocsLayout />}>
          <Route path="/" element={<Overview />} />
          <Route path="/instalacao" element={<Installation />} />
          <Route path="/cores" element={<Colors />} />
          <Route path="/tipografia" element={<Typography />} />
          <Route path="/acentos" element={<Accents />} />
          <Route path="/componentes/buttons" element={<Buttons />} />
          <Route path="/componentes/forms" element={<Forms />} />
          <Route path="/componentes/data" element={<DataDisplay />} />
          <Route path="/componentes/feedback" element={<Feedback />} />
          <Route path="/componentes/overlays" element={<Overlays />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
