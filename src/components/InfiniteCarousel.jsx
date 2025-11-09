import '../css/InfiniteCarousel.css';

const IMAGES = [
  'https://framerusercontent.com/images/Zm2rFD8yBYdiMVE9z2ziw5tEY.jpg?scale-down-to=512&width=1920&height=1280',
  'https://framerusercontent.com/images/x8l04R1KOQbshg1wQSn2WzFqIEE.jpg?scale-down-to=1024&width=1920&height=2880',
  'https://framerusercontent.com/images/wFQXmzOAsPdzOzcN75Klr9cA.jpg?scale-down-to=512&width=1920&height=1280',
  'https://framerusercontent.com/images/ALF8XY13G4rXHxlNnL10lVUaQY.jpg?scale-down-to=512&width=1920&height=1280',
  'https://framerusercontent.com/images/Zm2rFD8yBYdiMVE9z2ziw5tEY.jpg?scale-down-to=512&width=1920&height=1280',
  'https://framerusercontent.com/images/x8l04R1KOQbshg1wQSn2WzFqIEE.jpg?scale-down-to=1024&width=1920&height=2880',
  'https://framerusercontent.com/images/wFQXmzOAsPdzOzcN75Klr9cA.jpg?scale-down-to=512&width=1920&height=1280',
  'https://framerusercontent.com/images/ALF8XY13G4rXHxlNnL10lVUaQY.jpg?scale-down-to=512&width=1920&height=1280',
];

const InfiniteCarousel = ({ images = IMAGES }) => {
  const duplicatedImages = [...images, ...images];
  
  return (
    <div className="carousel-container">
      <div className="carousel-wrapper">
        {duplicatedImages.map((src, index) => (
          <div 
            key={index} 
            className={`slide-item ${index % 2 === 0 ? 'slide-large' : 'slide-small'}`}
          >
            <img 
              src={src} 
              alt={`Slide ${index + 1}`} 
              className="slide-image" 
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfiniteCarousel;