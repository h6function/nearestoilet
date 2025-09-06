import { useState, useEffect } from "react";
import { verifyAppsScriptIntegration } from "./logic";
import "./App.css";

function App() {
  const [data, setData] = useState<string>("");

  useEffect(() => {
    verifyAppsScriptIntegration().then((result) => {
      setData(result);
    });
  }, []);

  return <p>{data}</p>;
}

export default App;
