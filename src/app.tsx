import React from 'react';
import {createRoot} from 'react-dom/client'
import { HashRouter, Route, Routes } from 'react-router-dom';
import Layout from './component/Layout';
import Work from './pages/Work';

const root = createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <HashRouter>
            <Routes>
                <Route path='/' element={<Layout />}/>
                <Route path='/work' element={<Work />}/>
            </Routes>
        </HashRouter>
    </React.StrictMode>
)