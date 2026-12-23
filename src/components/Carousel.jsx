import { useState } from "react";

const Carousel = ({ pictures, title }) => {
  const [currentPicture, setCurrentPicture] = useState(0);
  const hasMultiplePictures = pictures.length > 1;

  const showPrevious = () => {
    setCurrentPicture((current) => (current === 0 ? pictures.length - 1 : current - 1));
  };

  const showNext = () => {
    setCurrentPicture((current) => (current === pictures.length - 1 ? 0 : current + 1));
  };

  return (
    <section className="carousel" aria-label="Photos du logement">
      <img className="carousel-image" src={pictures[currentPicture]} alt={title} />
      {hasMultiplePictures && (
        <>
          <button className="carousel-arrow carousel-previous" type="button" onClick={showPrevious} aria-label="Photo précédente">
            ‹
          </button>
          <button className="carousel-arrow carousel-next" type="button" onClick={showNext} aria-label="Photo suivante">
            ›
          </button>
          <p className="carousel-count">{currentPicture + 1}/{pictures.length}</p>
        </>
      )}
    </section>
  );
};

export default Carousel;
