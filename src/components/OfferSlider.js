import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './OfferSlider.css';

const OfferSlider = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 900,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
    };

    const offers = [
        { image: process.env.PUBLIC_URL + '/images/aioffer1.png', description: 'Get 50% off on all bestsellers!' },
        { image: process.env.PUBLIC_URL + '/images/offer1.jpg', description: 'Buy 1 Get 1 Free on select titles!' },
        { image: process.env.PUBLIC_URL + '/images/offer4.jpg', description: 'Free shipping on orders over $25!' },
    ];

    return (
        <div className="offer-slider">
            <Slider {...settings}>
                {offers.map((offer, index) => (
                    <div key={index} className="offer-slide">
                        <img src={offer.image} alt={`Offer ${index + 1}`} />
                        <p>{offer.description}</p>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default OfferSlider;

