import { useEffect } from "react";

function Database() {
  useEffect(() => {
    fetch("http://localhost:5000")
      .then((res) => res.text())
      .then((data) => console.log(data));
  }, []);

  return <h1>React Frontend</h1>;
}

export default Database;
