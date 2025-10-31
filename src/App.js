import React from 'react';
import './App.css';

class App extends React.Component{
  constructor(){
    super()
    this.state = {
      tasks : [
        {desc : "Buy fish", done : false, id :  Math.random()},
        {desc : "Butter", done : false, id :  Math.random()},
        {desc : "Buy bread", done : false, id :  Math.random()},
      ],
      textP : ""
    }
  }

  addTask=()=> (this.state.textP === "" || this.state.textP.length < 8) ? alert("Champ fera8") : this.setState({tasks : [...this.state.tasks, {desc : this.state.textP, done : false, id : Math.random() } ], textP : ""})
  handleDone=(a)=> this.setState({tasks : this.state.tasks.map((el,i,t)=> el.id == a ?  {...el, done : !el.done} :el )})
  handleDelete=(a)=> this.setState({tasks : this.state.tasks.filter((el,i,t)=> el.id != a)})
  render(){
    return(
      <div>
        <h1>TODO LIST</h1>
        <h2>You have {this.state.tasks.length} tasks</h2>

        {
          this.state.tasks.map((el ,i ,t)=> 
          <div>
            <h3 className={el.done && "tachtib"} >{el.desc}</h3>
            {/* <h4>{el.done ? "TRUE" : "FALSE"}</h4> */}
            <button onClick={()=>this.handleDone(el.id)}>Done</button>
            <button onClick={()=> this.handleDelete(el.id)}>Delete</button>
          </div>
          )
        }
        <br/>
        <br/>
        <input value={this.state.textP} type='text' onChange={(e)=> this.setState({textP : e.target.value})}/>
        <button onClick={this.addTask}>Add</button>
      </div>
    )
  }
}

export default App;
