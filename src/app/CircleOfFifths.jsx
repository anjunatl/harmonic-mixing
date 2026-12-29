import React, { useMemo, createContext, useContext } from 'react'
import { ResponsiveSunburst } from '@nivo/sunburst'
import { useKeyContext } from './KeyContext'
import CamelotMixer from './CamelotMixer'
import NoteMapping from './NoteMapping'
import './CircleOfFifths.scss'

const SEGMENT_COLORS = {
  "1A": "#91f2df", "1B": "#6beacb",
  "2A": "#a4f1b7", "2B": "#7aea8b",
  "3A": "#c4f49f", "3B": "#a2ee68",
  "4A": "#fadf9a", "4B": "#f7cc60",
  "5A": "#f7c8b4", "5B": "#f3a4b2",
  "6A": "#f4babf", "6B": "#f08e96",
  "7A": "#f4b7d1", "7B": "#ee89b3",
  "8A": "#ebb8e5", "8B": "#e08ad6",
  "9A": "#dbbefa", "9B": "#c395f8",
  "10A": "#c8d4fb", "10B": "#a3b8fa",
  "11A": "#aae6f9", "11B": "#7ad8f5",
  "12A": "#8ff1f2", "12B": "#6be9e9",
}

const GRAY = "#4a4a4a"

const SUNBURST_DATA = {
  name: 'root',
  children: Array.from({ length: 12 }, (_, i) => {
    const num = i === 0 ? 12 : i
    return {
      name: `${num}A`,
      camelotKey: `${num}A`,
      children: [{ name: `${num}B`, camelotKey: `${num}B`, value: 1 }],
    }
  }),
}

// CircleContext passes the active key, compatible keys, and click handler into
// module-level layer components (which can't receive arbitrary props from Nivo).
const CircleContext = createContext({ camelotKey: null, compatibleKeys: null, onKeyChange: null })

const arcPath = ({ startAngle, endAngle, innerRadius, outerRadius }) => {
  const la = endAngle - startAngle > Math.PI ? 1 : 0
  const x1 = Math.sin(startAngle) * outerRadius
  const y1 = -Math.cos(startAngle) * outerRadius
  const x2 = Math.sin(endAngle) * outerRadius
  const y2 = -Math.cos(endAngle) * outerRadius
  const x3 = Math.sin(endAngle) * innerRadius
  const y3 = -Math.cos(endAngle) * innerRadius
  const x4 = Math.sin(startAngle) * innerRadius
  const y4 = -Math.cos(startAngle) * innerRadius
  return `M ${x1} ${y1} A ${outerRadius} ${outerRadius} 0 ${la} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerRadius} ${innerRadius} 0 ${la} 0 ${x4} ${y4} Z`
}

// Single layer for both arc fills and selection border — both update in one render pass,
// eliminating the flicker that occurred when the colors prop and ActiveBorderLayer updated separately.
// The selection outline is drawn last so neighbouring segments cannot paint over it.
const HighlightAndFillLayer = ({ nodes, centerX, centerY }) => {
  const { camelotKey, compatibleKeys, onKeyChange } = useContext(CircleContext)
  const activeNode = nodes.find(n => n.data?.camelotKey === camelotKey)

  return (
    <g transform={`translate(${centerX},${centerY})`}>
      {nodes
        .filter(n => n.depth > 0)
        .map(node => {
          const key = node.data?.camelotKey
          if (!key) return null
          const isCompatible = !compatibleKeys || compatibleKeys.has(key)
          const fill = isCompatible ? (SEGMENT_COLORS[key] ?? GRAY) : GRAY

          return (
            <path
              key={key}
              d={arcPath(node.arc)}
              fill={fill}
              stroke="rgba(0,0,0,0.2)"
              strokeWidth={1}
              style={{ cursor: 'pointer' }}
              onClick={() => onKeyChange(key)}
            />
          )
        })}
      {activeNode && (
        <>
          {/* SVG filter rather than CSS filter, which Safari ignores on shapes inside an SVG.
              The enlarged region keeps the glow from being clipped. */}
          <filter id="active-segment-glow" x="-50%" y="-50%" width="200%" height="200%">
            {/* A shadow with no offset glows both inside and outside the stroke */}
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="5"
              style={{ floodColor: `hsl(from ${SEGMENT_COLORS[camelotKey]} h 100% 55%)` }}
            />
          </filter>
          <path
            d={arcPath(activeNode.arc)}
            fill="none"
            strokeWidth={2}
            filter="url(#active-segment-glow)"
            style={{ pointerEvents: 'none', stroke: `hsl(from ${SEGMENT_COLORS[camelotKey]} h 100% 45%)` }}
          />
        </>
      )}
    </g>
  )
}

const LabelsLayer = ({ nodes, centerX, centerY }) => {
  const { compatibleKeys } = useContext(CircleContext)
  return (
    <g transform={`translate(${centerX},${centerY})`}>
      {nodes
        .filter(n => n.depth > 0)
        .map(node => {
          const { startAngle, endAngle, innerRadius, outerRadius } = node.arc
          const midAngle = (startAngle + endAngle) / 2
          const midRadius = (innerRadius + outerRadius) / 2
          const x = Math.sin(midAngle) * midRadius
          const y = -Math.cos(midAngle) * midRadius
          const key = node.data.camelotKey
          const chromatic = NoteMapping.getChromaticNotationFromCamelotSignature(key)
          const isGray = compatibleKeys !== null && !compatibleKeys.has(key)
          const primaryColor = isGray ? '#fff' : '#111'
          const secondaryColor = isGray ? 'rgba(255,255,255,0.8)' : '#333'

          return (
            <text key={key} textAnchor="middle" style={{ pointerEvents: 'none', userSelect: 'none' }}>
              <tspan x={x} y={y} dy="-0.55em" style={{ fill: primaryColor, fontSize: 11, fontWeight: 700 }}>
                {chromatic}
              </tspan>
              <tspan x={x} dy="1.2em" style={{ fill: secondaryColor, fontSize: 9 }}>
                {key}
              </tspan>
            </text>
          )
        })}
    </g>
  )
}

const STABLE_LAYERS = [HighlightAndFillLayer, LabelsLayer]

const CircleOfFifths = () => {
  const { camelotKey, onKeyChange } = useKeyContext()

  const compatibleKeys = useMemo(() => {
    if (!camelotKey) return null
    const mixes = CamelotMixer.getMixesFor(camelotKey)
    const keys = new Set([camelotKey])
    mixes.possibleMixes.forEach(m => keys.add(m.newMix.signature))
    return keys
  }, [camelotKey])

  const circleContextValue = useMemo(
    () => ({ camelotKey, compatibleKeys, onKeyChange }),
    [camelotKey, compatibleKeys, onKeyChange]
  )

  return (
    <CircleContext.Provider value={circleContextValue}>
      <div className="CircleOfFifths">
        <ResponsiveSunburst
          data={SUNBURST_DATA}
          id="name"
          value="value"
          margin={{ top: 10, right: 10, bottom: 10, left: 10 }}
          cornerRadius={0}
          enableArcLabels={false}
          enableArcLinkLabels={false}
          layers={STABLE_LAYERS}
          animate={false}
          isInteractive={false}
          tooltip={() => (<></>)}
        />
      </div>
    </CircleContext.Provider>
  )
}

export default CircleOfFifths
