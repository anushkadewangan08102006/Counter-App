import { useState } from "react";
import "./App.css";
function App() {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [preview, setPreview] = useState("");
  const [liked,setLiked]=useState(false);
  const [likes,setLikes]=useState(10);

  function handleLike() {
    setLiked(!liked);
    setLikes((prev) =>liked?prev- 1 : prev + 1);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setPreview(text);
    setText("");
  }
  return (
   
    <div>
      <h1>Counter: {count}</h1>
      <div className="buttons">
      <button onClick={() => setCount(count + 1)}>Increment</button>

      <button onClick={() => setCount(Math.max(0, count - 1))}disabled={count === 0}>Decrement</button>
      <button onClick={() => setCount(count +3)}>ADD 3</button>
      <button onClick={() => setCount(count -3)}>SUBTRACT 3</button>
      <button onClick={() => setOpen(!open)}>{open?"Close":"Open"}</button>
      <button onClick={() => setCount(0)}>Reset</button>
      </div>

      <form onSubmit={handleSubmit}>
        <input type="text" value={text} onChange={(e)=>setText(e.target.value)} placeholder="Enter something"/>
        <button type="submit">Submit</button>
      </form>

      <h2>Preview</h2>
      <p>{preview}</p>
      <div>
      <button onClick={handleLike}>{liked?"❤️":"🤍"}</button>
      <h2>Likes:{likes}</h2>
    </div>
    </div>
    
  );
}

export default App;
