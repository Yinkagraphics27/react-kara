import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { B2b } from "./pages/B2b";
import Jobsite from "./pages/Jobsite";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/B2b" element={<B2b />} />
        <Route path="/Jobsite" element={<Jobsite />} />
      </Routes>
    </Router>
  );
};

export default App;
