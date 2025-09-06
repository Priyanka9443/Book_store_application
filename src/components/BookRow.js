
import React from 'react';
import './BookRow.css';

const BookRow = ({ title, books, onViewMore, showMore }) => {
    return (
        <div className="book-row">
            <h2>{title}</h2>
            <div className="book-items">
                {books.map((book, index) => (
                    <div key={index} className="book-item">
                        <img src={book.image} alt={book.title} />
                        <h3>{book.title}</h3>
                        <p>{book.author}</p>
                    </div>
                ))}
            </div>
            <button className="view-more-button" onClick={onViewMore}>
                {showMore ? 'View Less' : 'View More'}
            </button>
        </div>
    );
};

export default BookRow;






