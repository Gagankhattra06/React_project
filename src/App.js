import './App.css';
import UserData from './UserData';

function App() {
  return (
    <div className="App">
      <h1><center>Example Of Props</center></h1>
        <UserData uname="Gagan" age="27" post="Developer"/>
        <UserData uname="Heena" age="20" post="Trainer"/>
        <UserData uname="Aaftab" age="30" post="AI/ML Trainer"/>
    </div>
  );
}

export default App;
