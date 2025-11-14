import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Login from './pages/Login';
import Products from './pages/Products';
import { useAuth } from './hooks/useAuth';
import Navbar from './components/Navbar';
import Signup from './pages/Signup';
import Footer from './pages/Footer';
const queryClient = new QueryClient();

function App() {
  const { user, setUser } = useAuth();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Navbar user={user} setUser={setUser} />
        <Routes>
          <Route path="/" element={<Login setUser={setUser} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<Signup setUser={setUser} />} />
          <Route path="/products" element={<Products user={user} setUser={setUser} />} />
        </Routes>
        <Footer/>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
export default App;
