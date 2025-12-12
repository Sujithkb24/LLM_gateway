// App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NebulaLanding from "./pages/NebulaLanding.jsx";
import ValidatorsHub from "./pages/ValidatorsHub.jsx";
import ValidatorDetail from "./pages/ValidatorDetail.jsx";



const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NebulaLanding />} />
        <Route path="/hub" element={<ValidatorsHub />} />
        <Route path="/validators/:id" element={<ValidatorDetail />} />
      
      </Routes>
    </BrowserRouter>
  );
};

export default App;
