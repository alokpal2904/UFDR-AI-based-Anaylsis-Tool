import { useState } from "react";
import axios from "axios";

function App() {
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");
  const [file, setFile] = useState(null);

  const uploadFile = async () => {
    const form = new FormData();
    form.append("file", file);
    await axios.post("http://localhost:8000/upload", form);
    alert("UFDR uploaded & indexed");
  };

  const sendQuery = async () => {
    const form = new FormData();
    form.append("question", input);
    const res = await axios.post("http://localhost:8000/query", form);
    setChat([...chat, { q: input, a: res.data.answer }]);
    setInput("");
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">UFDR RAG Chat</h1>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={uploadFile}>Upload UFDR</button>

      <div className="chat-box">
        {chat.map((c, i) => (
          <div key={i} className="border p-2 my-2">
            <p><b>Q:</b> {c.q}</p>
            <p><b>A:</b> {c.a}</p>
          </div>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask something..."
      />
      <button onClick={sendQuery}>Send</button>
    </div>
  );
}

export default App;
