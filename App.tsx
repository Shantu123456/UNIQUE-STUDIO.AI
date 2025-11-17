
import React, { useState } from 'react';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';

// A lightweight, component-based state management instead of a full-blown context
// This simplifies the structure for this single-file project.

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    if (!isAuthenticated) {
        return <AuthPage onAuthSuccess={() => setIsAuthenticated(true)} />;
    }

    return <Dashboard />;
};

export default App;
