import "./App.css";
import { MyTitle } from "./components/Title";
import Post from "./components/Post.tsx";
import SessionBox from "./components/SessionBox.tsx";

function App() {
  return (
    <>
      <MyTitle />,
      <Post />
      <SessionBox />
    </>
  );
}

export default App;
