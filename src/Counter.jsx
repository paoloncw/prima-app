import { Component } from "react"

class Counter extends Component {
    state = { counter: 0 }
    incrementa = () => {
        this.setState(prev => ({ counter: prev.counter + 1 }))
    }
    render() {
        return <button onClick={this.incrementa}>{this.state.counter}</button>
    }
}

export default Counter