import { Greeting } from "./components/Greeting";
import { Message } from "./components/Message";
import { Button } from "./components/Button";

function App() {
  const handleClickbtn = () => {
    console.log("You tapped the btn!");
  };

  return (
    <div>
      <Greeting name="Polina" />
      <Message text="First react message!" />
      <Button onClick={handleClickbtn} />
    </div>
  );
}

export default App;
