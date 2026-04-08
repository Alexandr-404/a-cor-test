import { BrowserRouter } from "react-router-dom";
import { AppRouter } from "./app/router/AppRouter";
import "./app/styles/global.scss";

function App() {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
}

export default App;
