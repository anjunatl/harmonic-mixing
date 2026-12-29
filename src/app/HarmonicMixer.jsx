import React, { useState, useMemo } from 'react'
import CamelotPicker from './CamelotPicker'
import CamelotOutput from './CamelotOutput'
import CircleOfFifths from './CircleOfFifths'
import { KeyContext } from './KeyContext'
import './HarmonicMixer.css'

const HarmonicMixer = () => {
  const [camelotKey, setCamelotKey] = useState('1A')

  const keyContextValue = useMemo(
    () => ({ camelotKey, onKeyChange: setCamelotKey }),
    [camelotKey]
  )

  return (
    <KeyContext.Provider value={keyContextValue}>
      <div className="HarmonicMixer container-fluid">
        <div className="row">
          <div className="col">
            <header className="HarmonicMixer-header">
              <h1 className="HarmonicMixer-title">Harmonic Mixer</h1>
            </header>
          </div>
        </div>
        <div className="row">
          <div className="col HarmonicMixer-camelot-picker">
            <CamelotPicker />
          </div>
        </div>
        <div className="row">
          <div className="col HarmonicMixer-circle-of-fifths">
            <CircleOfFifths />
          </div>
        </div>
        <div className="row">
          <div className="col HarmonicMixer-camelot-output">
            <CamelotOutput camelotKey={camelotKey} />
          </div>
        </div>
      </div>
    </KeyContext.Provider>
  )
}

export default HarmonicMixer
