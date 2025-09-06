import React from "react";
import "./BookCard.css";

const BookCard = ({ book }) => {
  return (
    <div className="book-card">
      <img src={book.thumbnail} alt={book.title} className="book-thumbnail" />

      <div className="book-details">
        <h2 className="book-title">{book.title}</h2>
        <p className="book-author">by {book.author}</p>
        <p className="book-meta">
          {book.genre} • {book.year}
        </p>

        <a
          href={book.link}
          target="_blank"
          rel="noopener noreferrer"
          className="read-btn"
        >
          Read Book
        </a>
      </div>
    </div>
  );
};

export default BookCard;
