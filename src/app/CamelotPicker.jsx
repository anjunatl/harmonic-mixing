import React from 'react'
import { useKeyContext } from './KeyContext'
import CamelotMixer from './CamelotMixer'
import NoteMapping from './NoteMapping'
import './CamelotPicker.scss'

const letters = ['A', 'B']

const CamelotPicker = () => {
  const { camelotKey, onKeyChange } = useKeyContext()

  const number = CamelotMixer.getNumberFromSignature(camelotKey)
  const letter = CamelotMixer.getLetterFromSignature(camelotKey)

  const numericButtons = []
  for (let counter = 1; counter <= 12; counter++) {
    const keyNotation = NoteMapping.updateKeyNotationForDisplay(
      NoteMapping.getChromaticNotationFromCamelotSignature('' + counter + letter)
    )
    numericButtons.push(
      <button
        className={(number === counter ? 'btn btn-light' : 'btn btn-secondary') + ' segment-' + counter + letter}
        role='button'
        key={counter}
        onClick={() => onKeyChange('' + counter + letter)}
        camelotnumber={counter}>
        {keyNotation}<br /><strong>{counter}{letter}</strong>
      </button>
    )
  }

  const letterButtons = letters.map((displayLetter, index) => (
    <button
      className={letter === displayLetter ? 'btn btn-light' : 'btn btn-secondary'}
      role='button'
      key={index}
      onClick={() => onKeyChange('' + number + displayLetter)}
      camelotletter={displayLetter}>
      {displayLetter === 'A' ? 'Minor' : 'Major'}
    </button>
  ))

  return (
    <div className="CamelotPicker">
      <div className="letters top btn-group btn-group-lg" role="group" aria-label="Camelot letters">
        {letterButtons}
      </div>
      <div className="numbers middle btn-group btn-group-lg" role="group" aria-label="Camelot numbers">
        {numericButtons.slice(0, 6)}
      </div>
      <div className="numbers btn-group btn-group-lg" role="group" aria-label="Camelot numbers">
        {numericButtons.slice(6, 12)}
      </div>
    </div>
  )
}

export default CamelotPicker
