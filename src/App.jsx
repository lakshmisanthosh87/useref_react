// import { useRef } from "react";

// export default function App() {
//   const inputRef = useRef(null);

//   const handleFocus = () => {
//     inputRef.current.focus();
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <input ref={inputRef} placeholder="Type here..." />
//       <br /><br />
//       <button onClick={handleFocus}>Focus</button>
//     </div>
//   );
// }


import { useRef, useState, useEffect } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef(0);

  useEffect(() => {
    prevCountRef.current = count;
  }, [count]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Current Count: {count}</h2>
      <h2>Previous Count: {prevCountRef.current}</h2>

      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}
