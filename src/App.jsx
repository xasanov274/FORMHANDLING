import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [user, setUser] = useState(null);
  const [pass, setPass] = useState(null);
  const [mail, setMail] = useState(null);
  const [age, setAge] = useState(null);
  const [phone, setPhone] = useState(null);

  function submitData(e) {
    e.preventDefault();
    if (user === "abu" && pass == 1131 && mail ==  "xabu026@gmail.com" && age == 18 && phone == 931541131) {
      alert("you have signed in");
    } else {
      alert("user or pass incorrect");
    }

    setUser("")
    setPass("")
    setMail("")
    setAge("")
    setPhone("")
  }

  return (
    <>
      <form onSubmit={(e) => submitData(e)}>
        <input
          onChange={(e) => setUser(e.target.value)}
          placeholder="username"
          required
          type="text"
          value={user}
        />
        <input
          onChange={(e) => setPass(e.target.value)}
          placeholder="enter password"
          required
          type="password"
          value={pass}
        />
        <input
          onChange={(e) => setMail(e.target.value)}
          placeholder="enter email"
          required
          type="email"
          value={mail}
        />
        <input
          onChange={(e) => setAge(e.target.value)}
          placeholder="enter age"
          required
          type="number"
          value={age}
        />
        <input
          onChange={(e) => setPhone(e.target.value)}
          placeholder="enter phone"
          required
          type="tel"
          value={phone}
        />
        <button type="submit">submit</button>
      </form>
    </>
  );
}

export default App;
