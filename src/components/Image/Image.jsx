import React, { useEffect, useState } from 'react';
import './image.css';

const Image = () => {
  const [image, setImage] = useState(null);
  const [query, setQuery] = useState('nature'); // Default search query
  const [searchTerm, setSearchTerm] = useState('');
  const accessKey = 'un9WtygcpJtW5byT2HJWRkYZkA3ueB0q9mEDrsQxgUKIZq7IViXFzSgz'; // Replace with your Pexels API key

  useEffect(() => {
    // Fetch an image based on the search query from Pexels
    fetch(`https://api.pexels.com/v1/search?query=${query}&per_page=1`, {
      headers: {
        Authorization: accessKey, // Use the Pexels API key for authorization
      },
    })
      .then(response => response.json())
      .then(data => {
        if (data.photos && data.photos.length > 0) {
          setImage(data.photos[0]); // Set the first image from the returned photos
        } else {
          setImage(null); // No images found
        }
      })
      .catch(error => console.error("Error fetching image:", error));
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm) setQuery(searchTerm); // Trigger a new fetch with the search term
  };

  if (!image) {
    return <p>Loading...</p>;
  }

  return (
    <div className="image-container">
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search images..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-button">Search</button>
      </form>
      <img src={image.src.medium} alt={image.alt} className="pexels-image" />
      <p className="image-description">{image.alt || "Image from Pexels"}</p>
    </div>
  );
};

export default Image;
