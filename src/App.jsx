import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import ZodiacDetail from './pages/ZodiacDetail';
import ElementPage from "./pages/ElementPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="zodiac/:name" element={<ZodiacDetail />} />
        </Route>
        <Route path="/element/:element" element={<ElementPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;