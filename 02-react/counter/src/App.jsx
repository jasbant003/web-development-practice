import { Component } from "react"
import './App.css'
class App extends Component {
    constructor() {
        super()
        this.state = {
            count: 0
        }
    }
    incre = () => {
        this.setState({
            count: this.state.count + 1
        })
    }
    decre = () => {
        this.setState({
            count: this.state.count - 1
        })
    }
    reset = () => {
        this.setState({
            count: 0
        })
    }

    render() {

        return (
            <div>
                <center>
                    <div className="parent">
                        <div className="counter">
                            {this.state.count}
                        </div>
                        <div className="buttons">
                            <button onClick={this.incre}>+</button>
                            <button onClick={this.reset}>reset</button>
                            <button onClick={this.decre}>-</button>
                        </div>
                    </div>
                </center>
            </div>
        )
    }
}
export default App
