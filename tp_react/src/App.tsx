import { useState, useEffect } from "react";
import {BrowserRouter, Route, Link, Routes} from 'react-router-dom';
import { myBooks } from "./components/listBook";
import {BookCard} from "./components/BookCard";
const Home = () => <h2>Home</h2>;

const Counter = () => {
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem("count");
    return saved ? Number(saved) : 0;
  });

  useEffect(() => {
    localStorage.setItem("count", count.toString());
  }, [count]);
  
  const increment = () => {
    setCount(count + 1);
  }

  const decrement = () => {
    setCount(count - 1);
  }
  
  const reset = () => {
    setCount(0);
  }

  let couleur;
  if (count > 0) {
    couleur = 'green';
  } else if (count < 0) {
    couleur = 'red';
  } else {
    couleur = 'black';
  }
  return(
    <div>
      <p  style={{  
              fontSize: '40px',  
              fontWeight: 'bold',
              color: couleur,
              }}>
                
                Compte: {count}</p>
            <button onClick={increment}  className="btn">+</button>
        
            <button onClick={decrement} className="btn">-</button>
            <button onClick={reset} className="btn">Reset</button>
    </div>
  )
}

function Library() {
  return(
    <div>
      <h2>Library</h2>
      <div className="listBook">
        {myBooks.map((book) => (
          <BookCard 
            key={book.id} 
            title={book.title} 
            auteur={book.author} />
        ))}
      </div>
    </div>
  )
};

function App() {
  
  return(
    <BrowserRouter>
    <div style={{textAlign: 'center', marginTop: '50px'}}>
      <nav>
        <Link to="/">Home</Link> | <Link to="/counter">Counter</Link> | <Link to="/library">Library</Link>
      </nav>
      <div style={{marginTop : '10px'}}>
        <input type="text" placeholder="recherche"/>
        <button>Recherche</button>
      </div>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/library" element={<Library />} />
          <Route path= "*" element={<h2>404 Not Found</h2>} />
        </Routes>
      </main>
      
    </div>
    </BrowserRouter>
    
  );
}
export default App;