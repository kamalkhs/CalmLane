import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Terminal from './Terminal';
import Coach from './Coach';

const SinglePage = () => {
    return (
        <div className="min-h-screen w-full" style={{ position: 'relative', zIndex: 1 }}>
            <Routes>
                <Route path="/" element={<Terminal />} />
                <Route path="/coach" element={<Coach />} />
            </Routes>
        </div>
    );
};

export default SinglePage;
