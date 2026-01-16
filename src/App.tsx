import { useState } from "react";
import "./App.css";
import Pagination from "./components/Pagination/Pagination";
import RepoList from "./components/RepoList/RepoList";
import SearchBar from "./components/SearchBar/SearchBar";

function App() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleSearch = () => {
    if (!query.trim()) return;

    setPage(1); // reset page on new search
    console.log("SEARCH TRIGGERED", { query, page: 1 });
  };

  return (
    <div className="App">
      <h1 className="title">Github Repository Search</h1>
      <SearchBar
        query={query}
        onQueryChange={setQuery}
        onSearch={handleSearch}
        loading={loading}
      />
      <RepoList />
      <Pagination />
    </div>
  );
}

export default App;
