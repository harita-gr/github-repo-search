import "./App.css";
import Pagination from "./components/Pagination/Pagination";
import RepoList from "./components/RepoList/RepoList";
import SearchBar from "./components/SearchBar/SearchBar";

function App() {
  return (
    <div className="App">
      <h1 className="title">Github Repository Search</h1>
      <SearchBar />
      <RepoList />
      <Pagination />
    </div>
  );
}

export default App;
