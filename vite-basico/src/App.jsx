import Header from "./components/Header";
import Hero from "./components/Hero";
import SearchBox from "./components/SearchBox";
import PropertiesSection from "./components/PropertiesSection";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Hero />
        <SearchBox />
        <PropertiesSection />
      </main>
    </div>
  );
}

export default App;