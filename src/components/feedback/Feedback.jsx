
const Feedback = ({good, neutral, bad, totalFeedback, positiveFeedBackPercent}) => {

    return (
        <div>
            <p>Good : {good}</p>
            <p>Neutral : {neutral}</p>
            <p>Bad : {bad}</p>
            <p>Total feedback count : {totalFeedback}</p>
            <p>Positive % : {positiveFeedBackPercent}</p>
        </div>
    )

}

export default Feedback;