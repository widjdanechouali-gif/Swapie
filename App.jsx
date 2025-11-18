import NavBar from './NavBar.jsx';
import SideBar from './SideBar.jsx';
import ErrorPage from './ErrorPage';
import Settings from './Settings.jsx';
import CreateService from './CreateService.jsx';
import CreateDemand from './CreateDemand.jsx';
import Chat from './Chat.jsx';
import UserDetails from './UserDetails.jsx';
import './NavBar.css';
import './SideBar.css';
import './Settings.css';
import './ErrorPage.css';
import './CreateService.css';
import './CreateDemand.css';
import './Chat.css';
import './UserDetails.css';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <SideBar />
      <div className="main-layout">
        <div className="main-content">
          <UserDetails />
        </div>
      </div>
    </div>
  );
}

export default App;