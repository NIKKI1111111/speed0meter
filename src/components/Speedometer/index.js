// Write your code here
import {Component} from 'react'
import './index.css'

class Speedometer extends Component {
  state = {speed: 0}
  increaseSpeed = () => {
  this.setState(prevState =>
    prevState.speed < 200
      ? { speed: prevState.speed + 10 }
      : null
  )
}
  applyBreak = ()=>{
    this.setState(prevState =>
    prevState.speed > 0
      ? { speed: prevState.speed - 10 }
      : null
    )
  }

  render() {
    const {speed} = this.state
    return (
      <div className="bg">
        <div className="cont">
          <h1>SPEEDOMETER</h1>
          <img
            src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png"
            alt="speedometer"
          />
          <h2>Speed is {speed}mph</h2>
          <p>Min Limit is 0mph, Max Limit is 200mph</p>
          <button type="button" onClick={this.increaseSpeed}>
            Accelerate
          </button>
          <button className="btn" type="button" onClick={this.applyBreak}>
            Apply Brake
          </button>
        </div>
      </div>
    )
  }
}

export default Speedometer
