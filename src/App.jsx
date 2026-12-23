import './assets/scss/App.scss';

import { Route, Routes } from 'react-router';
import HomePage from './pages/Home.jsx';
import LogementPage from './pages/Logement.jsx';
import NotFound from './pages/NotFound.jsx';
import LearnMore from './pages/LearnMore.jsx';

function App() {

  return (
    <Routes>
      <Route>
        <Route index element={<HomePage />} />
        <Route path="Logement/:id" element={<LogementPage />} />
        <Route path="404" element={<NotFound />} />
        <Route path="About" element={<LearnMore />} />
      </Route>
    </Routes>
  )
}

export default App
