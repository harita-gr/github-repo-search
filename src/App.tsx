import { useState } from "react";
import "./App.css";
import Pagination from "./components/Pagination/Pagination";
import RepoList from "./components/RepoList/RepoList";
import SearchBar from "./components/SearchBar/SearchBar";
import type { GitHubRepo, GitHubSearchResponse } from "./types/github";

function App() {
  const [query, setQuery] = useState<string>("");
  const [results, setResults] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const [page, setPage] = useState<number>(1);
  const [totalCount, setTotalCount] = useState<number>(0);

  const PER_PAGE: number = 10;

  const fetchRepositories = async (
    searchQuery: string = query,
    pageNumber: number = page
  ): Promise<void> => {
    setHasSearched(true);
    setLoading(true);
    setError(null);

    console.log("FETCH INITIATED", searchQuery, pageNumber);

    try {
      const response: Response = await fetch(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(
          searchQuery
        )}&page=${pageNumber}&per_page=${PER_PAGE}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch repositories.");
      }

      const data: GitHubSearchResponse = await response.json();

      setResults(data.items);
      setTotalCount(data.total_count);

      console.log("FETCH SUCCESS", data.items, data.total_count);
    } catch (error: unknown) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    // Prevent empty searches
    if (!query.trim()) return;

    // Reset to first page on new search
    setPage(1);
    fetchRepositories(query, 1);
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

      <RepoList
        results={results}
        loading={loading}
        error={error}
        hasSearched={hasSearched}
      />
      <Pagination />
    </div>
  );
}

export default App;
