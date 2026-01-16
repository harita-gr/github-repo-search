import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import "./App.css";

import Footer from "./components/Footer/Footer";
import Pagination from "./components/Pagination/Pagination";
import RepoList from "./components/RepoList/RepoList";
import SearchBar from "./components/SearchBar/SearchBar";
import SortSelect from "./components/SortSelect/SortSelect";

import type { GitHubRepo, GitHubSearchResponse } from "./types/github";
import type { SortOption } from "./types/sort";

import { PER_PAGE, MAX_RESULTS, DEFAULT_SORT } from "./utils/constants";

function App() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState<string>("");
  const [results, setResults] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const [page, setPage] = useState<number>(1);
  const [totalCount, setTotalCount] = useState<number>(0);

  const [sortOption, setSortOption] = useState<SortOption>(DEFAULT_SORT);

  // Fetch repositories from GitHub API
  const fetchRepositories = async (
    searchQuery: string = query,
    pageNumber: number = page,
    sort: SortOption = sortOption
  ): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      let url = `https://api.github.com/search/repositories?q=${encodeURIComponent(
        searchQuery
      )}&page=${pageNumber}&per_page=${PER_PAGE}&sort=${sort}&order=desc`;

      const response: Response = await fetch(url);

      // Handle rate limit exceeded error
      if (response.status === 403) {
        setError("GitHub API rate limit exceeded. Please wait and try again.");
        return;
      }

      // Handle other errors
      if (!response.ok) {
        throw new Error("Failed to fetch repositories.");
      }

      const data: GitHubSearchResponse = await response.json();

      setResults(data.items);
      setTotalCount(data.total_count);
    } catch (error: unknown) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    // Prevent empty searches
    if (!query.trim()) return;

    setHasSearched(true);

    // Update URL parameters
    setSearchParams({
      q: query,
      page: "1",
      sort: sortOption,
    });

    // Reset to first page on new search
    setPage(1);
    fetchRepositories(query, 1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);

    setSearchParams({
      q: query,
      page: String(newPage),
      sort: sortOption,
    });

    fetchRepositories(query, newPage, sortOption);
  };

  // Fetch repositories when page changes
  useEffect(() => {
    if (!hasSearched) return;

    fetchRepositories(query, page, sortOption);
  }, [page]);

  // Initialize from URL parameters on mount
  useEffect(() => {
    const q = searchParams.get("q");
    const pageParam = searchParams.get("page");
    const sortParam = searchParams.get("sort") as SortOption | null;

    if (!q) return;

    const pageFromUrl = pageParam ? Number(pageParam) : 1;

    setQuery(q);
    setPage(pageFromUrl);
    setSortOption(sortParam ?? DEFAULT_SORT);
    setHasSearched(true);

    fetchRepositories(q, pageFromUrl, sortParam || DEFAULT_SORT);
  }, []);

  useEffect(() => {
    if (!hasSearched) return;

    setPage(1); // Reset to first page when sort changes

    setSearchParams({
      q: query,
      page: "1",
      sort: sortOption,
    });

    fetchRepositories(query, 1, sortOption);
  }, [sortOption]);

  const effectiveTotal = Math.min(totalCount, MAX_RESULTS);
  const totalPages = Math.ceil(effectiveTotal / PER_PAGE);

  return (
    <div className="App">
      <h1 className="title">Github Repository Search</h1>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        onSearch={handleSearch}
        loading={loading}
      />

      <SortSelect value={sortOption} onChange={setSortOption} />

      {error && <p className="error-message">{error}</p>}

      {hasSearched && !error && !loading && (
        <h3>Total Results: {totalCount}</h3>
      )}

      <RepoList results={results} loading={loading} hasSearched={hasSearched} />

      {results.length > 0 && (
        <>
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={(newPage) => {
              if (!loading) handlePageChange(newPage);
            }}
          />

          {effectiveTotal < totalCount && (
            <p className="status-message">
              Showing first {MAX_RESULTS} results only.
            </p>
          )}
        </>
      )}

      <Footer />
    </div>
  );
}

export default App;
