import { useNavigate } from "react-router-dom";

function Login() {
    const home = useNavigate();
    return (
        <div>
            <form>
                <h2>Login</h2>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Enter email" />
                <label htmlFor="password">password</label>
                <input type="password" id="password" placeholder="Enter password" />
                <button>Login</button>
                <button onClick={() => { home('/') }}>Home</button>
            </form>
        </div>
    )
}
export default Login;