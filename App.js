import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import StoreList from "./pages/StoreList";
import OwnerDashboard from "./pages/OwnerDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/admin" element={<Dashboard />} />

        <Route path="/stores" element={<StoreList />} />

        <Route path="/owner" element={<OwnerDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;