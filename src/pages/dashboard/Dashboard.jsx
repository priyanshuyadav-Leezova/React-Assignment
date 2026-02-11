import { useAuth } from '../../auth/AuthContext';
import Button from '../../components/button/Button';
import '../../App.css';

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="container">
      <div className="formContainer dashboardContainer">
        <h2>Welcome, {user?.name}!</h2>
        <p>You have successfully logged in with <strong>{user?.email}</strong>.</p>
        <Button onClick={logout} className="logout-btn">
          Logout
        </Button>
      </div>
    </div>
  );
}

export default Dashboard;