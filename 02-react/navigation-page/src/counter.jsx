import { Component } from "react";
import './counter.css'
class Counter extends Component {
    constructor() {
        super();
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
            <div className="counter-parent">
                <div className="counter">
                    {this.state.count}
                </div>
                <div className="counter-buttons">
                    <button className="cntr" onClick={this.incre}>+</button>
                    <button className="cntr" onClick={this.reset}>reset</button>
                    <button className="cntr" onClick={this.decre}>-</button>
                </div>
            </div>
        )
    }
}
export default Counter;
