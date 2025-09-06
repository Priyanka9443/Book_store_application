import React, { useState } from 'react';

import BookSlider from './components/BookSlider';
import Header from './components/Header';


import BookRow from './components/BookRow';
import OfferSlider from './components/OfferSlider';
import Footer from "./components/Footer";

import './App.css';


const App = () => {
    const sliderBooks = [
        { image: process.env.PUBLIC_URL + '/images/book1.jpg', title: 'It ends with us', author: 'Collen Hoover' },
        { image: process.env.PUBLIC_URL + '/images/book2.jpg', title: 'The Mountain is you', author: 'Briannia West' },
        { image: process.env.PUBLIC_URL + '/images/book3.jpg', title: 'You like it Darker ' ,author: 'Stephen King' },
        { image: process.env.PUBLIC_URL + '/images/book4.jpg', title: 'Stop overthinking', author: 'Nick Trenton' },
        { image: process.env.PUBLIC_URL + '/images/book5.jpg', title: 'The Unspoken Name ', author: 'A.K. LarKwood' },
    ];
    const books = [
        { image: process.env.PUBLIC_URL + '/images/book1.jpg', title: 'Book 1', author: 'Author 1' },
        { image: process.env.PUBLIC_URL + '/images/book2.jpg', title: 'Book 2', author: 'Author 2' },
        { image: process.env.PUBLIC_URL + '/images/book3.jpg', title: 'Book 3', author: 'Author 3' },
        { image: process.env.PUBLIC_URL + '/images/book4.jpg', title: 'Book 4', author: 'Author 4' },
        { image: process.env.PUBLIC_URL + '/images/book5.jpg', title: 'Book 5', author: 'Author 5' },
    ];
    const classicBooks = [
        { image: process.env.PUBLIC_URL + '/images/book29.jpg', title: 'Classic Book 1', author: 'Author 1' },
        { image: process.env.PUBLIC_URL + '/images/book30.jpg', title: 'Classic Book 2', author: 'Author 2' },
        { image: process.env.PUBLIC_URL + '/images/book31.jpg', title: 'Classic Book 3', author: 'Author 3' },
        { image: process.env.PUBLIC_URL + '/images/book32.jpg', title: 'Classic Book 4', author: 'Author 4' },
        { image: process.env.PUBLIC_URL + '/images/book33.jpg', title: 'Classic Book 5', author: 'Author 5' },
    ];

    const thrillerBooks = [
        { image: process.env.PUBLIC_URL + '/images/book14.jpg', title: 'Thriller Book 1', author: 'Author 1' },
        { image: process.env.PUBLIC_URL + '/images/book15.jpg', title: 'Thriller Book 2', author: 'Author 2' },
        { image: process.env.PUBLIC_URL + '/images/book16.jpg', title: 'Thriller Book 3', author: 'Author 3' },
        { image: process.env.PUBLIC_URL + '/images/book17.jpg', title: 'Thriller Book 4', author: 'Author 4' },
        { image: process.env.PUBLIC_URL + '/images/book18.jpg', title: 'Thriller Book 5', author: 'Author 5' },
    ];

    const kidsBooks = [
        { image: process.env.PUBLIC_URL + '/images/book9.jpg', title: 'Kids Book 1', author: 'Author 1' },
        { image: process.env.PUBLIC_URL + '/images/book10.jpg', title: 'Kids Book 2', author: 'Author 2' },
        { image: process.env.PUBLIC_URL + '/images/book11.jpg', title: 'Kids Book 3', author: 'Author 3' },
        { image: process.env.PUBLIC_URL + '/images/book12.jpg', title: 'Kids Book 4', author: 'Author 4' },
        { image: process.env.PUBLIC_URL + '/images/book13.jpg', title: 'Kids Book 5', author: 'Author 5' },
    ];

    const textbooks = [
        { image: process.env.PUBLIC_URL + '/images/book19.jpg', title: 'Textbook 1', author: 'Author 1' },
        { image: process.env.PUBLIC_URL + '/images/book20.jpg', title: 'Textbook 2', author: 'Author 2' },
        { image: process.env.PUBLIC_URL + '/images/book21.jpg', title: 'Textbook 3', author: 'Author 3' },
        { image: process.env.PUBLIC_URL + '/images/book22.jpg', title: 'Textbook 4', author: 'Author 4' },
        { image: process.env.PUBLIC_URL + '/images/book23.jpg', title: 'Textbook 5', author: 'Author 5' },
    ];

    const trendingBooks = [
        { image: process.env.PUBLIC_URL + '/images/book24.jpg', title: 'Trending Book 1', author: 'Author 1' },
        { image: process.env.PUBLIC_URL + '/images/book25.jpg', title: 'Trending Book 2', author: 'Author 2' },
        { image: process.env.PUBLIC_URL + '/images/book26.jpg', title: 'Trending Book 3', author: 'Author 3' },
        { image: process.env.PUBLIC_URL + '/images/book27.jpg', title: 'Trending Book 4', author: 'Author 4' },
        { image: process.env.PUBLIC_URL + '/images/book28.jpg', title: 'Trending Book 5', author: 'Author 5' },
    ];

    const [showMoreClassicBooks, setShowMoreClassicBooks] = useState(false);
    const [showMoreThrillerBooks, setShowMoreThrillerBooks] = useState(false);
    const [showMoreKidsBooks, setShowMoreKidsBooks] = useState(false);
    const [showMoreTextbooks, setShowMoreTextbooks] = useState(false);
    const [showMoreTrendingBooks, setShowMoreTrendingBooks] = useState(false);

    return (
        <div className="App">
             <Header />
            <h1></h1>
            
            <div className="bubbles">
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>

            </div>
           
            <OfferSlider />
            <div className="slider-container">
                <BookSlider books={sliderBooks} />
                <img src={process.env.PUBLIC_URL + '/images/decorative-image.jpg'} alt="Decorative" className="decorative-image" />
            </div>
            <div className="book-rows-container">
                <BookRow
                    title="Classic Books"
                    books={showMoreClassicBooks ? classicBooks : classicBooks.slice(0, 3)}
                    onViewMore={() => setShowMoreClassicBooks(!showMoreClassicBooks)}
                    showMore={showMoreClassicBooks}
                />
                 <div className="bubbles">
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
            </div>
                <BookRow
                    title="Thriller Books"
                    books={showMoreThrillerBooks ? thrillerBooks : thrillerBooks.slice(0, 3)}
                    onViewMore={() => setShowMoreThrillerBooks(!showMoreThrillerBooks)}
                    showMore={showMoreThrillerBooks}
                />
                <BookRow
                    title="Kids Books"
                    books={showMoreKidsBooks ? kidsBooks : kidsBooks.slice(0, 3)}
                    onViewMore={() => setShowMoreKidsBooks(!showMoreKidsBooks)}
                    showMore={showMoreKidsBooks}
                />
                <BookRow
                    title="Textbooks"
                    books={showMoreTextbooks ? textbooks : textbooks.slice(0, 3)}
                    onViewMore={() => setShowMoreTextbooks(!showMoreTextbooks)}
                    showMore={showMoreTextbooks}
                />
                <BookRow
                    title="Trending Books"
                    books={showMoreTrendingBooks ? trendingBooks : trendingBooks.slice(0, 3)}
                    onViewMore={() => setShowMoreTrendingBooks(!showMoreTrendingBooks)}
                    showMore={showMoreTrendingBooks}
                />
            <div className="bubbles">
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
            </div>
            </div>
            <Footer />
        </div>
         
    );
};

export default App;