import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeController from "./HomeController";
import LaunchControl from "./LaunchControl";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Main route controlled */}
        <Route path="/" element={<HomeController />} />

        {/* Admin only toggle */}
        <Route path="/launch" element={<LaunchControl />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;