import { useState } from "react";

function App() {
  let [ding, setding] = useState(null);

  function sqr(num) {
    return num * num;
  }
  return (
    <>
      <input onChange={(e) => setding(sqr(e.target.value))} />
      <p>{ding}</p>
    </>
  );
}
export default App