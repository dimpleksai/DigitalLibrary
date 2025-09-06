import React from "react";
import BookCard from "../bookCard/BookCard";
import "./BookGrid.css";

const BookGrid = ({ books }) => {
  return (
    <div className="book-grid">
      {books.map((book, index) => (
        <BookCard key={index} book={book} />
      ))}
    </div>
  );
};

export default BookGrid;
