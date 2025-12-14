import { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import React from "react";
import CreateAccount from "./pages/CreateAccount";
import ProfileOwner from "./pages/ProfileOwner";
import ProfileVisitor from "./pages/ProfileVisitor";
import Login from "./pages/Login";
function App() {
  return (
    <Router>
      <Routes>
        <Route index element={<CreateAccount />} />
        <Route path="createaccount" element={<CreateAccount />} />
        <Route path="profileowner" element={<ProfileOwner />} />
        <Route path="profilevisitor" element={<ProfileVisitor />} />
        <Route path="login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
