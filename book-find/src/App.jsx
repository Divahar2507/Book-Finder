import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";
import Favorites from "./components/Favorites";

const App = () => {
  const [books, setBooks] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [filterLang, setFilterLang] = useState("");
  const [filterYear, setFilterYear] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 12;

  useEffect(() => {
  // 1️⃣ Load favorites from localStorage
  const stored = JSON.parse(localStorage.getItem("favorites")) || [];
  setFavorites(stored);

  // 2️⃣ Fetch random books on first load
  const fetchRandomBooks = async () => {
    const keywords = ["fiction", "adventure", "technology", "history", "science"];
    const randomKeyword = keywords[Math.floor(Math.random() * keywords.length)];
    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${randomKeyword}&maxResults=40`
      );
      const data = await res.json();
      setBooks(data.items || []);
      setCurrentPage(1); // reset to first page
    } catch (err) {
      console.error("Error fetching random books:", err);
    }
  };

  fetchRandomBooks();
}, []); // runs only once on mount


  // Load favorites from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  // Fetch books from Google Books API
  const fetchBooks = async (query) => {
    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=40`
      );
      const data = await res.json();
      setBooks(data.items || []);
      setCurrentPage(1);
    } catch (err) {
      console.error("Error fetching books:", err);
    }
  };

  // Toggle favorite from search results
  const toggleFavorite = (book) => {
    const exists = favorites.some((fav) => fav.id === book.id);
    let updated;
    if (exists) {
      updated = favorites.filter((fav) => fav.id !== book.id);
    } else {
      updated = [...favorites, book];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  // Remove favorite (for Favorites section)
  const removeFavorite = (bookId) => {
    const updated = favorites.filter((fav) => fav.id !== bookId);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  // Filter books
  const filteredBooks = books.filter((book) => {
    const langMatch = filterLang ? book.volumeInfo.language === filterLang : true;
    const year = book.volumeInfo.publishedDate?.substring(0, 4);
    const yearMatch = filterYear ? year === filterYear : true;
    return langMatch && yearMatch;
  });

  // Pagination
  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  return (
    <div className="min-h-screen bg-black py-6 px-4 text-white">
      <h1 className="text-2xl font-bold text-center mb-4">📚 Book Finder</h1>

      {/* Search Bar */}
      <SearchBar onSearch={fetchBooks} />

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-4 justify-center">
        <select
          value={filterLang}
          onChange={(e) => setFilterLang(e.target.value)}
          className="px-3 py-1 border border-gray-700 rounded bg-gray-800 text-white"
        >
          <option value="">All Languages</option>
          <option value="en">English</option>
          <option value="fr">French</option>
          <option value="es">Spanish</option>
          <option value="hi">Hindi</option>
        </select>

        <select
          value={filterYear}
          onChange={(e) => setFilterYear(e.target.value)}
          className="px-3 py-1 border border-gray-700 rounded bg-gray-800 text-white"
        >
          <option value="">All Years</option>
          {Array.from({ length: 12 }, (_, i) => 2014 + i).map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {/* Book List */}
      <h2 className="text-xl font-semibold mb-2">Search Results</h2>
      {currentBooks.length === 0 ? (
        <p className="text-center text-gray-500">No books found.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {currentBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>

          {/* Pagination buttons */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-4 gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1 border rounded ${
                    currentPage === i + 1
                      ? "bg-blue-500 text-white"
                      : "bg-gray-800 text-white border-gray-700"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {/* Favorites Section */}
      <h2 className="text-xl font-semibold mt-6 mb-2">Favorites</h2>
      <Favorites favorites={favorites} onRemoveFavorite={removeFavorite} />
    </div>
  );
};

export default App;
