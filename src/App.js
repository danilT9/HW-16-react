import { Section } from './comps/Section.jsx';
import { Notification } from './comps/Notification.jsx';
import { FeedbackOptions } from './comps/FeedbackOptions.jsx';
import { Statistics } from './comps/Statistics.jsx';
import { useState } from 'react';

const App = () => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  
  const countTotalFeedback = () => good + neutral + bad;
  
  const addGood = () => {
    setGood(good + 1)
  }
  
  const addNeutral = () => {
    setNeutral(neutral + 1)
  }
  
  const addBad = () => {
    setBad(bad + 1)
  }

  return (
    <>
      <Section title="Please feedback">
        <FeedbackOptions addGood={addGood} addNeutral={addNeutral} addBad={addBad} />
      </Section>
      <Section title="Statistics">
        {countTotalFeedback() > 0 ? (<Statistics good={good} neutral={neutral} bad={bad} />) : (<Notification message="There is no feedback" />)}
      </Section>
    </>
  );
}


export default App;