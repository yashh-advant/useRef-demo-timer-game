import React, { useRef, useState } from 'react'
import ResultModal from './ResultModal';

function TimerChallenge({ title, targetTime }) {

    // const [timerExpired, setTimerExpired] = useState(false);
    // const [timerStarted, setTimerStarted] = useState(false);
    const [remainingTime, setRemainingTime] = useState(targetTime * 1000)

    const timer = useRef();
    const dialogRef = useRef();

    const timerIsActive = remainingTime > 0 && remainingTime < targetTime * 1000

    if (remainingTime <= 0) {
        clearInterval(timer.current)
        dialogRef.current.open();
        // setRemainingTime(prev => targetTime * 1000);
    }

    const handleStart = () => {
        timer.current = setInterval(() => {
            setRemainingTime(prev => prev - 10)
        }, 10)
    }

    function handleStop() {
        dialogRef.current.open();
        clearInterval(timer.current);
    }
    
    function handleReset(){
        setRemainingTime(prev => targetTime * 1000)
    }

    return (
        <>
            <ResultModal ref={dialogRef} result={'lost'} targetTime={targetTime} onReset={handleReset} remainingTime={remainingTime} />
            <section className='challenge'>
                <h2>{title}</h2>
                <p className='challenge-time'>
                    {targetTime} second{targetTime > 1 ? 's' : null}
                </p>
                <p>
                    <button onClick={timerIsActive ? handleStop : handleStart}>
                        {timerIsActive ? 'Stop' : 'Start'} Challenge
                    </button>
                </p>
                <p>
                    {timerIsActive ? 'Timer is Active' : 'Timer is inactive'}
                </p>
            </section>
        </>
    )
}

export default TimerChallenge