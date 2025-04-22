    import { useState, useEffect } from 'react';
    import axios from 'axios';

    const API_KEY = 'ii8erWLZr7GN2Icxzsd0ZzKLJgJ93Uvp';

    const useGif = () => {
    const [gif, setGif] = useState('');
    const [loading, setLoading] = useState(false);

    async function fetchData(tag = '') {
        setLoading(true);
        try {
        const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
        console.log("Fetching URL:", url);  // Log the URL
        const { data } = await axios.get(url);
        const imageUrl = data.data.images.downsized_large.url;
        console.log("Fetched GIF URL:", imageUrl);  // Log the gif URL
        setGif(imageUrl);
        } catch (error) {
        console.error("Error fetching gif:", error);
        setGif('');  // Set gif to empty string on error
        }
        setLoading(false);
    }

    useEffect(() => {
        fetchData();  // Fetch a random gif on mount
    }, []);

    return { gif, loading, fetchData };
    };

    export default useGif;
