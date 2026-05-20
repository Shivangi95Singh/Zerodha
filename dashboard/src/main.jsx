import { StrictMode } from 'react'
import React from "react";
import ReactDOM from "react-dom/client";
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from './App.jsx'
import Home from "./components/Home";
createRoot(document.getElementById('root')).render(
    <React.StrictMode>
    <BrowserRouter>
      <Routes>
      {/*  * taki poora page reload na ho */}
        <Route path="/*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
