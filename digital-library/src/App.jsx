import React, { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import BookGrid from "./components/bookGrid/BookGrid.jsx";
import sampleData from "./assets/sampledata.json";

const App = () => {
  const [books, setBooks] = useState(sampleData);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");

  const genres = [...new Set(sampleData.map((book) => book.genre))];

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGenre =
      selectedGenre === "All" || book.genre === selectedGenre;

    return matchesSearch && matchesGenre;
  });

  return (
    <div>
      <Navbar
        genres={genres}
        onSelectGenre={(genre) => setSelectedGenre(genre)}
        onSearch={(query) => setSearchQuery(query)}
        onShowAll={() => {
          setSelectedGenre("All");
          setSearchQuery("");
        }}
      />
      {/* <BookGrid books={filteredBooks} /> */}
    </div>
  );
};

export default App;
