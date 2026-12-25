import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from '@/lib/AppContext';
import { Home } from '@/pages/Home';
import { AuthPage } from '@/pages/Auth';
import { Dashboard } from '@/pages/Dashboard';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/signup" element={<AuthPage mode="signup" />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
