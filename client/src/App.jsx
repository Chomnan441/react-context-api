import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { DataProvider } from "./context/UserContext.jsx";

import HomePage from "./pages/HomePage.jsx";
import ViewProductPage from "./pages/ViewProductPage.jsx";

function App() {
  return (
    <div className="App">
      <DataProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product/view/:id" element={<ViewProductPage />} />
          </Routes>
        </Router>
      </DataProvider>
    </div>
  );
}

export default App;
