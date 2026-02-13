import { useState } from "react";
const App = () => {
  const [shake, setshake] = useState(false);
  const [pass, setPass] = useState([]);
  const [heading, setHeading] = useState("RESTRICTED ACCESS");
  const password = "1111";
  let value = (e) => {
    console.log(e.target.value);
    // const codelength = ;
    setPass((prev) => {
      if (prev.length < 4) return [...prev, e.target.value];
      return prev;
    });
  };

  const del = (e) => {
    setPass((prev) => prev.slice(0, -1));
  };
  const go = () => {
    if (pass.join("") === password) {
      setHeading("ACCESS GRANTED");
    } else {
      setHeading("RESTRICTED ACCESS");
      setshake(true);
      setPass([]);
      setTimeout(() => {
        setshake(false);
      }, 2000);
    }

    // setHeading(
    //   pass.join("") === password ? "ACCESS GRANTED" : "RESTRICTED ACCESS",
    // );
  };
  return (
    <div className="w-screen h-screen  justify-center items-center flex main">
      {/* top section */}
      <div className="w-72 h-96 flex justify-center flex-col items-center rounded-2xl gap-5 p-5  box">
        <div className="flex justify-center items-center flex-col gap-4">
          <div className="ibox  h-12 w-12 rounded-full flex text-2xl justify-center items-center">
            <i className="fa-solid fa-lock i"></i>
          </div>
          <h1 className="text-white font-bold tracking-wider">{heading}</h1>
        </div>
        {/* 4 circle */}
        <div className={`flex gap-3 mb-2  ${shake ? "shake" : ""}`}>
          <div
            className={`rounded-full  h-3 w-3 ${
              pass.length > 0 ? "bg-blue-400" : "bg-gray-400"
            }`}
          ></div>
          <div
            className={`rounded-full  h-3 w-3 ${
              pass.length > 1 ? "bg-blue-400" : "bg-gray-400"
            }`}
          ></div>
          <div
            className={`rounded-full  h-3 w-3 ${
              pass.length > 2 ? "bg-blue-400" : "bg-gray-400"
            }`}
          ></div>

          <div
            className={`rounded-full  h-3 w-3 ${
              pass.length > 3 ? "bg-blue-400" : "bg-gray-400"
            }`}
          ></div>
        </div>
        {/* number pad */}
        <div className="w-full  grid grid-cols-3 grid-rows-4 gap-2 place-items-center   ">
          <button className="btn" value="1" onClick={value}>
            1
          </button>
          <button className="btn" value="2" onClick={value}>
            2
          </button>
          <button className="btn" value="3" onClick={value}>
            3
          </button>
          <button className="btn" value="4" onClick={value}>
            4
          </button>
          <button className="btn" value="5" onClick={value}>
            5
          </button>
          <button className="btn" value="6" onClick={value}>
            6
          </button>
          <button className="btn" value="7" onClick={value}>
            7
          </button>
          <button className="btn" value="8" onClick={value}>
            8
          </button>
          <button className="btn" value="9" onClick={value}>
            9
          </button>
          <button className="btn" onClick={del}>
            <i className="fa-solid fa-delete-left"></i>
          </button>
          <button className="btn " value="0" onClick={value}>
            0
          </button>
          <button className="btn " onClick={go}>
            GO
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
