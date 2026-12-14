import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const cleanEmail = email.trim();

        if (cleanEmail === 'admin@gmail.com' && password === 'letmein') {
            setError('');
            navigate('/home', {
                state: {
                    account: { email: cleanEmail },
                },
            });
        } else {
            setError('Invalid email or password!');
        }
    };

    return (
        <div className="container">
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>
                <div className={`custom-input ${error ? 'custom-input-error' : ''}`}>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="admin@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className={`custom-input ${error ? 'custom-input-error' : ''}`}>
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                {error && <p className="error">{error}</p>}

                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;