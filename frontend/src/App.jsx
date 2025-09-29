import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import { store } from './redux/store';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import BoardPage from './pages/BoardPage';
import Navbar from './components/Navbar';
import './App.css';

function ProtectedRoute({ children }) {
    const { token } = useSelector((state) => state.auth);
    return token ? children : <Navigate to="/login" />;
}

function PublicRoute({ children }) {
    const { token } = useSelector((state) => state.auth);
    return !token ? children : <Navigate to="/dashboard" />;
}

function AppContent() {
    const { token } = useSelector((state) => state.auth);
    
    return (
        <Router>
            <div className="min-h-screen bg-gray-50">
                {token && <Navbar />}
                <Routes>
                    <Route path="/login" element={
                        <PublicRoute>
                            <LoginPage />
                        </PublicRoute>
                    } />
                    <Route path="/register" element={
                        <PublicRoute>
                            <RegisterPage />
                        </PublicRoute>
                    } />
                    <Route path="/dashboard" element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    } />
                    <Route path="/board/:id" element={
                        <ProtectedRoute>
                            <BoardPage />
                        </ProtectedRoute>
                    } />
                    <Route path="/" element={<Navigate to="/dashboard" />} />
                </Routes>
            </div>
        </Router>
    );
}

function App() {
    return (
        <Provider store={store}>
            <AppContent />
        </Provider>
    );
}

export default App;