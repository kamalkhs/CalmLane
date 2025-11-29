import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import SinglePage from './components/SinglePage';

function App() {
    return (
        <div className="app-shell">
            <div className="app-gradient" />
            <Router>
                <SinglePage />
            </Router>
        </div>
    );
}

export default App;
