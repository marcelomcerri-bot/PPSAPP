import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import EstatutoIdosoPage from './pages/EstatutoIdosoPage';
import PnaishPage from './pages/PnaishPage';
import PnhPage from './pages/PnhPage';
import PnpsPage from './pages/PnpsPage';
import PnsttPage from './pages/PnsttPage';
import SusPage from './pages/SusPage';
import PoliticasPessoaIdosaPage from './pages/PoliticasPessoaIdosaPage';
import ReferenciasPage from './pages/ReferenciasPage';
import GlossaryPage from './pages/GlossaryPage';
import TimelinePage from './pages/TimelinePage';
import ScrollToTop from './utils/ScrollToTop';
import PnslgbtPage from './pages/PnslgbtPage';
import PnspcdPage from './pages/PnspcdPage';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="estatuto-do-idoso" element={<EstatutoIdosoPage />} />
          <Route path="pnaish" element={<PnaishPage />} />
          <Route path="pnh" element={<PnhPage />} />
          <Route path="pnps" element={<PnpsPage />} />
          <Route path="pnstt" element={<PnsttPage />} />
          <Route path="sus" element={<SusPage />} />
          <Route path="politicas-da-pessoa-idosa" element={<PoliticasPessoaIdosaPage />} />
          <Route path="pnspcd" element={<PnspcdPage />} />
          <Route path="pnslgbt" element={<PnslgbtPage />} />
          <Route path="referencias" element={<ReferenciasPage />} />
          <Route path="glossario" element={<GlossaryPage />} />
          <Route path="linha-do-tempo" element={<TimelinePage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
