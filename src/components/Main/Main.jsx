import React, { useContext, useState, useRef, useEffect, useCallback } from 'react';
import './Main.css';
import { assets } from '../../assets/assets';
import { Context } from '../../context/Context';

const cache = {}; // Cache for storing API responses
const Main = () => {
  const { onSent, recentPrompt, showResult, loading, resultData, setInput, input } = useContext(Context);
  const fileInputRef = useRef(null);
  const [debouncedInput, setDebouncedInput] = useState(input);
  const [isListening, setIsListening] = useState(false); // Track if the mic is listening
  const [images, setImages] = useState([]); // Store Unsplash images

  const UNSPLASH_API_KEY = '5KN8VdhfPBPqH_DIItp3CtNlHIxUSCA9lbnZgETKYOs'; // Replace with your Unsplash API key
  const UNSPLASH_URL = 'https://api.unsplash.com/search/photos';

  // Debounce input handling
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedInput(input);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [input]);

  // Fetch Unsplash images based on user input
  useEffect(() => {
    if (debouncedInput.toLowerCase().includes("image of")) {
      const query = debouncedInput.replace("image of", "").trim();
      fetchImages(query);
    }
  }, [debouncedInput]);

  const fetchImages = async (query) => {
    if (!query) return;

    const cacheKey = `unsplash-${query}`;
    if (cache[cacheKey]) {
      setImages(cache[cacheKey]);
      return;
    }

    try {
      const response = await fetch(`${UNSPLASH_URL}?query=${query}&client_id=${UNSPLASH_API_KEY}`);
      const data = await response.json();
      const imageUrls = data.results.map((result) => result.urls.regular);
      setImages(imageUrls);
      cache[cacheKey] = imageUrls; // Cache the result
    } catch (error) {
      console.error("Error fetching images from Unsplash:", error);
    }
  };

  // Voice recognition setup
  const recognition = useRef(null);
  useEffect(() => {
    // Initialize SpeechRecognition object
    window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (window.SpeechRecognition) {
      recognition.current = new window.SpeechRecognition();
      recognition.current.continuous = false; // Stop after each phrase
      recognition.current.interimResults = false; // Only get final results
      recognition.current.lang = 'en-US'; // Set language
      recognition.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput((prev) => prev + ' ' + transcript); // Append recognized text
      };
      recognition.current.onend = () => setIsListening(false); // Stop listening
    } else {
      console.warn("SpeechRecognition API is not supported in this browser.");
    }
  }, [setInput]);

  const toggleListening = () => {
    if (isListening) {
      recognition.current.stop();
      setIsListening(false);
    } else {
      recognition.current.start();
      setIsListening(true);
    }
  };

  // Other functions
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log("Uploaded file:", file);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      onSent();
    }
  };

  const handleCardClick = (promptText) => {
    setInput(promptText);
    onSent();
  };

  return (
    <div className='main'>
      <div className="nav">
        <p className="siku">MODERNBOT</p>
        <img src="https://tse4.mm.bing.net/th?id=OIP.kcYqbY0u4odCSmD_jUI9NgHaHa&pid=Api&P=0&h=180" alt="" />
      </div>
      <div className="main-container">
        {showResult ? (
          <div className="result">
            <div className='result-title'>
              <img src="https://tse4.mm.bing.net/th?id=OIP.kcYqbY0u4odCSmD_jUI9NgHaHa&pid=Api&P=0&h=180" alt="" />
              <p>{recentPrompt}</p>
            </div>
            <div className="result-data">
              {loading ? (
                <div className="loader">
                  <hr className="animated-bg" />
                  <hr className="animated-bg" />
                  <hr className="animated-bg" />
                </div>
              ) : (
                <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="greet">
              <p><span>Hello, Dear.</span></p>
              <p>How can I assist you today?</p>
            </div>
            <div className="cards">
              <div className="card" onClick={() => handleCardClick('Suggest beautiful places to see on an upcoming road trip')}>
                <p>Suggest beautiful places to see on an upcoming road trip in india</p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div className="card" onClick={() => handleCardClick('Briefly summarize this concept: urban planning')}>
                <p>Briefly summarize this concept: urban planning</p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div className="card" onClick={() => handleCardClick('Brainstorm team bonding activities for our work retreat')}>
                <p>Brainstorm team bonding activities for our work retreat</p>
                <img src={assets.message_icon} alt="" />
              </div>
              <div className="card" onClick={() => handleCardClick('Improve the readability of the following code')}>
                <p>Improve the readability of the following code</p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>
          </>
        )}
        <div className="main-bottom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              value={input}
              type="text"
              placeholder='Enter a prompt here'
            />
            <div>
              <img
                src={assets.gallery_icon}
                width={30}
                alt="Upload"
                onClick={() => fileInputRef.current.click()}
              />
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileUpload}
              />
              <img
                src={assets.mic_icon}
                width={30}
                alt="Mic"
                onClick={toggleListening} // Toggle listening on mic click
                style={{ cursor: 'pointer', opacity: isListening ? 1 : 0.5 }} // Indicate listening state
              />
              {input && <img onClick={() => onSent()} src={assets.send_icon} width={30} alt="" />}
            </div>
          </div>
          <p className="bottom-info">
            created by rahul and satyam
          </p>
        </div>
      </div>

      {/* Display images fetched from Unsplash */}
      {images.length > 0 && (
        <div className="image-gallery">
          {images.map((image, index) => (
            <img key={index} src={image} alt={`Unsplash Image ${index}`} className="unsplash-image" />
          ))}
        </div>
      )}
    </div>
  );
};

export default Main;