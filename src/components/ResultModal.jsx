import React, { useImperativeHandle, useRef } from 'react'
import { createPortal } from 'react-dom';

function ResultModal({ ref,onReset, result,targetTime, remainingTime }) {

  const dialog = useRef();
  const userLost = remainingTime <= 0;
  const updatedTime = (remainingTime/1000).toFixed(2);
  const score = Math.round((1 - remainingTime/(targetTime * 1000))*100)

  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      }
    }
  })

  return createPortal(
    <dialog ref={dialog} className='result-modal' onClose={onReset}>
      {userLost && <h2>You Lost </h2>}
      {!userLost && <h2>Your Score : {score}</h2>}
      <p>
        The Target time was <strong>{targetTime}</strong> seconds.
      </p>
      <p>
        You Stopped the timer at <strong>{updatedTime}</strong> second left.
      </p>
      <form method='dialog' onSubmit={onReset}>
        <button>Close</button>
      </form>
    </dialog>,
    document.getElementById('modal')
  )
}

export default ResultModal