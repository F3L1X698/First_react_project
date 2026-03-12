import { useState } from "react";

function App () {
  const [age, setAge] = useState("");
return (
<>
  <input type="number" value={age} onChange={(e) => setAge (e.target.value)} placeholder="Enter your age:"/>


</>
)
}

export default App