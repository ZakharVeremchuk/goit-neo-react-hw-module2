import css from './Options.module.css'


const Options = ({callbackFunc, totalFeedback, resetFeedbackFunc}) => {

    return (
        <div className={css.buttonArea}>
            <button onClick={() => callbackFunc("good")}>Good</button>
            <button onClick={() => callbackFunc("neutral")}>Neutral</button>
            <button onClick={() => callbackFunc("bad")}>Bad</button>
            {totalFeedback && <button onClick={() => resetFeedbackFunc()}>Reset</button>}
        </div>
    )

}

export default Options;