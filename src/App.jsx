import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

import Start from "./pages/Start";
import Home from "./pages/Home";
import Puzzle from "./pages/Puzzle";
import Memory from "./pages/Memory";
import Final from "./pages/Final";

function ReloadHandler() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // if page reload and not on start page
    if (location.pathname !== "/") {
      navigate("/", { replace: true });
    }
  }, []);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ReloadHandler />

      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/home" element={<Home />} />
        <Route path="/puzzle" element={<Puzzle />} />
        <Route path="/memory" element={<Memory />} />
        <Route path="/final" element={<Final />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;