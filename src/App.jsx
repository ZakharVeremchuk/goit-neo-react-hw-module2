import { useEffect, useState } from 'react';
import './App.css'
import Description from './components/description/Description';
import Feedback from './components/feedback/Feedback';
import Options from './components/options/Options';
import Notification from './components/notification/Notification';

function App() {
  const [feedback, setFeedback] = useState(() => {
    const savedFeedback = window.localStorage.getItem("saved-feedback")

    if(savedFeedback !== null) {
      return JSON.parse(savedFeedback);
    }
    
    return {good: 0, neutral: 0, bad: 0};
  })

  const updateFeedback = (feedbackType) => {
    setFeedback((prev) => ({
      ...prev,
      [feedbackType]: prev[feedbackType] + 1
    }));
  }
  
  const resetFeedback = () => {
    setFeedback({good : 0, neutral : 0, bad : 0});
  }

  useEffect(() => {
    window.localStorage.setItem("saved-feedback", JSON.stringify(feedback));
  }, [feedback])

  const totalFeedback = feedback.good + feedback.neutral + feedback.bad;
  const positivePercent = totalFeedback > 0 ? Math.round((feedback.good / totalFeedback) * 100): 0;

  return (
    <>
      <Description />
      <Options callbackFunc={updateFeedback} totalFeedback={totalFeedback > 0} resetFeedbackFunc={resetFeedback}/>
      {totalFeedback > 0 ?  <Feedback {...feedback} totalFeedback={totalFeedback} positiveFeedBackPercent={positivePercent}/> : <Notification/>}
    </>
  )
}

export default App
