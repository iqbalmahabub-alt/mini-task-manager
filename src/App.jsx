import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar.jsx";
import { useTheme } from "./context/ThemeContext.jsx";
import About from "./pages/About.jsx";
import TaskList from "./pages/TaskList.jsx";

function App() {
  const { theme } = useTheme();

  return (
    <div className={`app ${theme}`}>
      <Navbar />

      <main className="page-container">
        <Routes>
          <Route path="/" element={<TaskList />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;