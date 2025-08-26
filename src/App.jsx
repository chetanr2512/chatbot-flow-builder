import React from "react";
import "./App.css";
import Navbar from "./Components/Navbar";
import ReactflowContainer from "./Components/ReactflowContainer/ReactflowContainer";

const App = () => {
return (
    <div className="flex flex-col h-screen">
      {/* navbar component */}
      <Navbar />
      {/* reactflow component */}
      <ReactflowContainer />
    </div>
  );
};

export default App;
