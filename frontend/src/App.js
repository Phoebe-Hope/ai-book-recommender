import './App.css';
import { useState } from "react";
import Lottie from "lottie-react";
import booksAnimation from "./animations/girl_with_books.json";
import BookCardSkeleton from './BookCardSkeleton';

function App() {
  
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) return; //dont fetch empty query

      setLoading(true);
      setResults([])

      try {
        const response = await fetch('http://127.0.0.1:8000/api/search/?q=${query}');
        if (!response.ok) throw new Error("Network response was not ok")
        const data = await response.json();
        setResults(data.books ||[]);
      } catch (error) {
        console.error("Error finding books: ", error);
        alert("Something went wrong.  Please try again.");
      } finally {
        setLoading(false);
      }
  };

  return (
    <div className="App p-4">
      <h1 className="text-2xl font-bold"> Book Recommender </h1>

      {/* Search form */}
      <form onSubmit={handleSearch} className="mt-4 flex gap-2">
        {/* Input box for typing the search query */}
        <input
          type="text"
          placeholder="Search books..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border p-2 flex-grow"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Search</button>
      </form>


      {/* Loading animation */}
      {loading && (
        <div className="loading-overlay">
            <Lottie animationData={booksAnimation}
            loop={true}
            style={{ width:150, height: 150}}/>
        </div>
      )}

      {/*Display Search results grid*/}

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {results.length === 0 && !loading ? (
          <p>No results found.</p>
        ) : (
          results.map((book, index) => (
            <li
            key={index}
            className="border rounded-lg p-4 shadow hover:shadow-md flex gap-4"
            >
              {book.cover && (
                <img src={book.cover} alt={book.title} className="w-24 h-auto" />
              )}
              <div>
                <h2 className="font-bold text-lg">{book.title}</h2>
                <p className="text-gray-700">{book.author}</p>
                <p className="text-gray-500">{book.publish_year}</p>
              </div>
            </li>
          ))
        )}
      </ul>

    </div>
  );
    
  
} 

export default App;
