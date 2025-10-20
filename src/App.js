
import React, { useEffect, useState } from "react";

const App = () => {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((response) => response.json())
      .then((data) => setQuotes(data.quotes.slice(0, 10))) 
      .catch((error) => console.error("Error fetching quotes:", error));
  }, []); 

  return (
    <div style={{ padding: "20px" }}>
      <h2>Quotes List</h2>
      {quotes.map((item) => (
        <h1 key={item.id}>{item.quote}</h1>
      ))}
    </div>
  );
};

export default App;
