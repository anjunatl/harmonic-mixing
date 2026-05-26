import React, { useState } from 'react'
import CamelotPicker from './CamelotPicker'
import CamelotOutput from './CamelotOutput'
import CircleOfFifths from './CircleOfFifths'
import './HarmonicMixer.css'

const HarmonicMixer = (props) => {

  const [camelotKey, setCamelotKey] = useState(null);

  const updateKey = (camelotState) => {
    setCamelotKey(camelotState);
  }

  return (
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
          <CamelotPicker camelotKey={camelotKey} onKeyChange={updateKey}></CamelotPicker>
        </div>
      </div>
      <div className="row">
        <div className="col HarmonicMixer-circle-of-fifths">
          <CircleOfFifths camelotKey={camelotKey} onKeyChange={updateKey} />
        </div>
      </div>
      {camelotKey !== null && (
        <div className="row">
          <div className="col HarmonicMixer-camelot-output">
            <CamelotOutput camelotKey={camelotKey}></CamelotOutput>
          </div>
        </div>
      )}
    </div>
  )
}

export default HarmonicMixer 
// export interface IHarmonicMixer extends React.FC<IHarmonicMixerProps> { }
