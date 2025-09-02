import React, { useState, useEffect } from "react";
import { HeartIcon as HeartOutline } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";

const BookCard = ({ book, favorites, onToggleFavorite }) => {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    setIsFav(favorites.some(fav => fav.id === book.id));
  }, [favorites, book.id]);

  const handleClick = () => {
    onToggleFavorite(book);
  };

  return (
    <div className="bg-gray-900 shadow-md rounded-md overflow-hidden flex flex-col text-white">
      {/* Image clickable to Google Books page */}
      <a
        href={book.volumeInfo.infoLink}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gray-800 flex items-center justify-center h-40 w-full relative"
      >
        <img
          src={book.volumeInfo.imageLinks?.thumbnail || "https://via.placeholder.com/128x200"}
          alt={book.volumeInfo.title}
          className="max-h-full max-w-full object-contain"
        />
        {/* Favorite button stays on top-right */}
        <button
          className="absolute top-2 right-2 text-red-500 w-6 h-6"
          onClick={(e) => { 
            e.preventDefault(); // prevent link click when toggling favorite
            handleClick(); 
          }}
        >
          {isFav ? <HeartSolid /> : <HeartOutline />}
        </button>
      </a>

      <div className="p-3 flex-1 flex flex-col justify-between">
        <h3 className="text-sm font-semibold mb-1 line-clamp-2">{book.volumeInfo.title}</h3>
        <p className="text-xs text-gray-300 mb-1 line-clamp-1">
          {book.volumeInfo.authors ? book.volumeInfo.authors.join(", ") : "Unknown author"}
        </p>
      </div>
    </div>
  );
};

export default BookCard;
