import React from "react";
import { HeartIcon } from "@heroicons/react/24/solid"; // optional, for filled heart
import { HeartIcon as HeartOutline } from "@heroicons/react/24/outline"; // optional, for empty heart

const Favorites = ({ favorites, onRemoveFavorite }) => {
  if (favorites.length === 0)
    return (
      <p className="text-center text-gray-500 text-sm">
        No favorite books yet.
      </p>
    );

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mt-2">
      {favorites.map((book) => {
        const volumeInfo = book.volumeInfo || {};
        const thumbnail =
          volumeInfo.imageLinks?.thumbnail || "https://via.placeholder.com/128x200";
        const title = volumeInfo.title || "Untitled";
        const authors = volumeInfo.authors?.join(", ") || "Unknown author";

        return (
          <div
            key={book.id}
            className="bg-gray-900 shadow-md rounded-md overflow-hidden flex flex-col text-white"
          >
            <div className="bg-gray-800 flex items-center justify-center h-36 w-full">
              <img
                src={thumbnail}
                alt={title}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="p-2 flex-1 flex flex-col justify-between">
              <h3 className="text-xs font-semibold mb-1 line-clamp-2">{title}</h3>
              <p className="text-[10px] text-gray-300 mb-1 line-clamp-1">{authors}</p>

              {/* Heart Remove Button */}
              <button
                onClick={() => onRemoveFavorite(book.id)}
                className="flex items-center justify-center gap-1 bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-xs mt-auto"
              >
                <HeartIcon className="w-3 h-3" />
                Remove
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Favorites;
