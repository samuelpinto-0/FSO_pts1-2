import { useState } from 'react'

const Button = ({onClick,text}) => (
  <button onClick={onClick}>
    {text}
  </button>
)

const average = (good,bad,total) => { return (good+(bad*-1))/total }

const positive = (good, total) => {return good/total}

const StatisticsLine = ({text, value}) => {
  return (
    <tr>
    <td> {text} </td>
    <td> {value} </td>
    </tr>
  )
}

const Statistics = ({good,bad,neutral,total}) => {

  if (total == 0) {
    return (
      <div>
        <h1>Statistics</h1>
        No feedback given
      </div>
    )
  }

  return (
    <div>
    <h1>Statistics</h1>
    <div>
      <table>
      <StatisticsLine text='good' value={good} ></StatisticsLine>
      <StatisticsLine text='neutral' value={neutral} ></StatisticsLine>
      <StatisticsLine text='bad' value={bad} ></StatisticsLine>
      <StatisticsLine text='all' value={total} ></StatisticsLine>
      <StatisticsLine text='average' value={average(good,bad,total)} ></StatisticsLine>
      <StatisticsLine text='positive' value={positive(good,total)} ></StatisticsLine>
      </table>
    </div>
    </div>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const [total, setTotal] = useState(0)

  const addGood = () => {
    console.log('good before:'+good)
    const newgood = good+1
    setGood(newgood)
    console.log('good after:'+newgood)
    const newtotal = total+1
    setTotal(newtotal)
  }

  const addNeutral = () => {
    console.log('neutral before:'+neutral)
    const newneutral = neutral+1
    setNeutral(newneutral)
    console.log('neutral after:'+newneutral)
    const newtotal = total+1
    setTotal(newtotal)
  }

  const addBad = () => {
    console.log('bad before:'+bad)
    const newbad = bad+1 
    setBad(newbad)
    console.log('bad after:'+newbad)
    const newtotal = total+1
    setTotal(newtotal)
  }


  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={addGood} text='good' />
      <Button onClick={addNeutral} text='neutral' />
      <Button onClick={addBad} text='bad' />
      
      <Statistics good={good} neutral={neutral} bad={bad} total={total}/>
    </div>
  )
}

export default App