// App.jsx
import React from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import Main from './components/Main/Main';
import Home from './components/Home';
import { Route, Routes } from 'react-router-dom'
import Gif from './components/Gif/GifTemp';
import Image from './components/Image/Image';
import Summarize from './components/Summarize/Summarize';


function App() {
  return (
    <Routes>
      {/* Home route (without Sidebar) */}
      <Route path="/" element={<Home />} />

      {/* Main route with Sidebar */}
      <Route
        path="/main"
        element={<>
          <Sidebar />
          <Main />
        </>} />

      {/* Features route */}
      <Route path="/gif" element={<Gif />} />
      <Route path="/image" element={<Image/>}/>
      <Route path="/summarize" element={<Summarize/>}/>
    </Routes>
  );
}

export default App;
