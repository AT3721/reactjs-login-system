import { useLocation, useNavigate } from 'react-router-dom';

function Home() {
    const location = useLocation();
    const navigate = useNavigate();

    const account = location.state?.account;

    if (!account?.email) {
        return (
            <div className="container">
                <h1>Access Denied</h1>
                <p className="error">You need to log in first to view this page.</p>
                <button type="button" onClick={() => navigate('/')}>
                    Go to Login
                </button>
            </div>
        );
    }

    return (
        <div className="container">
            <h1>Home</h1>
            <p className="welcome-text">Welcome, {account.email}!</p>
            <button type="button" onClick={() => navigate('/')}>
                Logout
            </button>
        </div>
    );
}

export default Home;