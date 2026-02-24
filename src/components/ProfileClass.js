    import React from "react";
    class ProfileClass extends React.Component {
        constructor(props){
            console.log("Constrtuctor called")
            super(props)
            this.state = {
                count : 0,
                count1 : 100
            }
        }
        render(){
            console.log("render called")
            const {name, department} = this.props
            const {count, count1} = this.state
        return (
            <div>
            <h1>This is the class based component </h1>
            <h2>Name : {name}</h2>
            <h2>Department : {department}</h2>
            <h2>Count : {count}</h2>
            <h2>count1 : {count1}</h2>
            <button onClick={()=>this.setState({
                count : count+1,
                count1: count1+1
            })}>SetCount</button>
            </div>
        )
        }
    }

    export default ProfileClass