const Course = (props) => {
  return (
    <h1>{props.course}</h1>
  )
}
const Parts = (props) => {
  return (
    <p>{props.part} {props.exercises}</p>
  )
}

const Content = (props) => {
  
  return (
    <div>
      <Parts part={props.part1.part} exercises={props.part1.exercises}/>
      <Parts part={props.part2.part} exercises={props.part2.exercises}/>
      <Parts part={props.part3.part} exercises={props.part3.exercises}/>
    </div>
  )
}

const Total = (props) => {
  return (
    <p>Number of exercises {props.exercises1 + props.exercises2 + props.exercises3}</p>
  )
}

const App = () => {
  const course = 'Half Stack application development'
  const parts = [
    {part: 'Fundamentals of React', exercises: 10},
    {part: 'Using props to pass data', exercises: 7},
    {part: 'State of a component', exercises: 14}
  ]  

  return (
    <div>
      <Course course={course}/>
      <Content part1={parts[0]} part2={parts[1]} part3={parts[2]} />
      <Total exercises1={parts[0].exercises} exercises2={parts[1].exercises} exercises3={parts[2].exercises}/>  
    </div>
  )
}

export default App