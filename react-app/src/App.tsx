// @lat: [[components#App]]
// @lat: [[state#Local state patterns]]
import { useState } from "react";

import Alert from "./components/Alert";
import Button from "./components/Button";
import ListGroup from "./components/ListGroup";

function App() {
  let items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];

  const[alertVisible, setAlertVisible] = useState(false);

  const handleSelectItem = (item: string) => console.log(item);
  
  return (
    <div>
      <ListGroup items={items} heading="Cities" onSelectItem={handleSelectItem}/>
      {alertVisible && <Alert onClose={() => setAlertVisible(false)}>Hello <span>World</span></Alert>}
      <Button color="dark" onClick={() => setAlertVisible(true)}>Hello</Button>
    </div>
  );
}

export default App;