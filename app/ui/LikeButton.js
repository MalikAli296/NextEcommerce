"use client";

import { useState } from 'react';

export default function LikeButton({ likes: initialLikes }) {
    const [likes, setLikes] = useState(initialLikes);
    const [liked, setLiked] = useState(false);

    const handleLikeClick = () => {
        if (liked) {
            setLikes(likes - 1);
        } else {
            setLikes(likes + 1);
        }
        setLiked(!liked);
    };
    return (
        <button 
            onClick={handleLikeClick}
            style={{
                padding: '10px 20px',
                backgroundColor: liked ? '#ff4081' : '#e0e0e0',
                color: liked ? '#fff' : '#000',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                marginTop: '15px'
            }}
        >
            {liked ? '❤️ Liked' : '🤍 Like'} ({likes})
        </button>
    );
}