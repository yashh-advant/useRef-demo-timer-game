import { useRef } from "react";
import { useState } from "react";

export default function Player() {

  const [playerName,setPlayerName] = useState();

  const inputRef = useRef();

  const handleSetNAme = () => {
    setPlayerName(inputRef.current.value)
    inputRef.current.value = null
  }

  return (
    <section id="player">
      <h2>Welcome {playerName ?? 'Unknown Entity'}</h2>
      <p>
        <input ref={inputRef} type="text" />
        <button onClick={handleSetNAme}>Set Name</button>
      </p>
    </section>
  );
}
