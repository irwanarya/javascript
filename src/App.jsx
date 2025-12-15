import { useState } from "react";
import Database from "./components/database";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Database />
    </>
  );
}

export default App;
