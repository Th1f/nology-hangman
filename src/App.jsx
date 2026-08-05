import "./App.scss";
import Content from "./_components/Content/content";
import Header from "./_components/Header/header";
//Better Error Handling
function App() {
  return (
    <div className="app-shell">
      <Header />
      <Content />
    </div>
  );
}

export default App;
