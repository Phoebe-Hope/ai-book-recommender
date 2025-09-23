import './App.css';
import { useState } from "react";

function App() {
  
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();

    const response = await fetch('http://127.0.0.1:8000/api/search/?q=${query}');
    const data = await response.json();

    setResults(data.books || []);
  }

  return (
    <div className="App">
      <h1> Book Recommender </h1>

      {/* Search form */}
      <form onSubmit={handleSearch}>
        {/* Input box for typing the search query */}
        <input
          type="text"
          placeholder="Search books..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {/*Display Search results*/}
      <ul>
        {results.map((book, index) => (
          <li key={index}>
            <img src={book.cover} alt={book.title} width={"50"}/>
            <strong>{book.title}</strong> by {book.author}  ({book.publish_year})
          </li>
        ))}
      </ul>

    </div>
  );
    
  
}

export default App;
