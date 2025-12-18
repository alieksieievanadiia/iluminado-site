import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import LampPage from './pages/LampPage';
import MirrorPage from './pages/MirrorPage';
import CurtainPage from './pages/CurtainPage';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/lamp" element={<LampPage />} />
                <Route path="/mirror" element={<MirrorPage />} />
                <Route path="/curtain" element={<CurtainPage />} />
            </Routes>
        </Router>
    );
}

export default App;