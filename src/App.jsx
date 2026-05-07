import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import Register from './pages/Register';
import Admin from './pages/Admin';

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Header />
        <main>
          <div className="app-wrapper">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/register" element={<Register />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </div>
        </main>
        <Footer />
      </ToastProvider>
    </BrowserRouter>
  );
}
