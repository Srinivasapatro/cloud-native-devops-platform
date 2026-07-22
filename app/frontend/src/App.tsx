import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <>
      <Navbar />

      <div className="container">
        <Sidebar />

        <Dashboard />
      </div>

      <Footer />
    </>
  );
}

export default App;
