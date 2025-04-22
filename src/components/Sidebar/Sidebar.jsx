import React, { useContext, useState } from 'react';
import './Sidebar.css';
import { assets } from '../../assets/assets';
import { Context } from '../../context/Context';

const Sidebar = () => {
    const [extended, setExtended] = useState(false);
    const { onSent, prevPrompts, setRecentPrompt, newChat, clearChat } = useContext(Context);

    const loadPrompt = async (prompt) => {
        await onSent(prompt);
        setRecentPrompt(prompt);
    };

    return (
        <div className='sidebar'>
            {/* Menu icon */}
            <img 
                src={assets.menu_icon} 
                alt="Menu" 
                className="menu" 
                onClick={() => {
                    console.log("Menu icon clicked!"); // Debugging log
                    setExtended(prev => !prev);
                }} 
            />
            
            {/* New Chat Section */}
            <div className="recent">
                <div onClick={() => newChat()} className="new-chat">
                    <img src={assets.plus_icon} alt="Plus Icon" />
                    <p>New Chat</p>
                </div>

                {/* Recent Prompts */}
                {extended && prevPrompts.map((item, index) => (
                    <div key={index} onClick={() => loadPrompt(item)} className="recent-entry">
                        <img src={assets.message_icon} alt="Message Icon" />
                        <p>{item.slice(0, 18)}...</p>
                    </div>
                ))}
            </div>

            {/* Clear Chat Section */}
            <div className="clear-chat" onClick={clearChat}>
                <p style={{ color: 'red' }}>Clear Chat</p>  {/* Set text color to red */}
            </div>
        </div>
    );
};

export default Sidebar;
