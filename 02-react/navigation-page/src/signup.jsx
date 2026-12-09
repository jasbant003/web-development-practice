import { useNavigate } from "react-router-dom";
import './signup.css'
function Signup() {
    const home = useNavigate();
    return (
        <div>
            <form>
                <h2>Create Account</h2>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="Enter name" />
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Enter email" />
                <label htmlFor="contact">Contact</label>
                <input type="number" id="contact" placeholder="Enter contact" />
                <label htmlFor="password">password</label>
                <input type="password" id="password" placeholder="Enter password" />
                <label htmlFor="re-enter">Re-enter</label>
                <input type="password" id="re-enter" placeholder="Re-enter password" />
                <button>Sign up</button>
                <button onClick={() => { home('/') }}>Home</button>
            </form>
        </div>
    )
}
export default Signup;