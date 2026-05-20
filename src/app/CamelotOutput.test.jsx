import React from 'react'
import { render, screen } from '@testing-library/react';
import CamelotOutput from './CamelotOutput'
import '@testing-library/jest-dom'

describe('Camelot output', () => {
  test('shows empty div when no camelot key is set', () => {
    const { container } = render(<CamelotOutput />)
    expect(screen.getByText('Set your current key above')).toHaveClass('empty')
    expect(container.getElementsByClassName('empty').length).toBe(1)
  })

  test('does not show the empty div when a camelot key is set', () => {
    const { container } = render(<CamelotOutput camelotKey="12A" />)
    expect(screen.queryByText('Set your current key above')).not.toBeInTheDocument()
    expect(container.getElementsByClassName('empty').length).toBe(0)
  })

  test('shows results table when a camelot key is set', () => {
    const { container } = render(<CamelotOutput camelotKey="12A" />)
    expect(screen.queryByText(/Transition from/)).toBeInTheDocument()
    const outputTables = container.getElementsByClassName('table')
    expect(outputTables.length).toBe(1);
  })

  test('has the expected number of results rows when a camelot key is set', () => {
    const { container } = render(<CamelotOutput camelotKey="12A" />)
    const results = container.getElementsByClassName('result')
    expect(results.length).toBe(7)
  })

  describe('segment colors and classes', () => {
    const validSegments = [
      '1A', '1B', '2A', '2B', '3A', '3B', '4A', '4B', '5A', '5B',
      '6A', '6B', '7A', '7B', '8A', '8B', '9A', '9B', '10A', '10B',
      '11A', '11B', '12A', '12B'
    ]

    test('renders header segment with correct class', () => {
      const { container } = render(<CamelotOutput camelotKey="12A" />)
      const headerSpan = container.querySelector('span.segment-12A')
      
      expect(headerSpan).toBeInTheDocument()
      expect(headerSpan).toHaveClass('segment-12A')
    })

    test('renders result cells with segment classes', () => {
      const { container } = render(<CamelotOutput camelotKey="12A" />)
      const resultCells = container.querySelectorAll('td[class*="segment-"]')
      
      expect(resultCells.length).toBeGreaterThan(0)
      
      resultCells.forEach((cell) => {
        const classes = Array.from(cell.classList)
        const segmentClass = classes.find(cls => cls.startsWith('segment-'))
        
        expect(segmentClass).toBeDefined()
        const segment = segmentClass.replace('segment-', '')
        expect(validSegments).toContain(segment)
      })
    })

    test('renders mix-notation cells with correct segment classes', () => {
      const { container } = render(<CamelotOutput camelotKey="1A" />)
      const notationCells = container.querySelectorAll('td.mix-notation')
      
      expect(notationCells.length).toBeGreaterThan(0)
      
      notationCells.forEach((cell) => {
        expect(cell).toHaveClass('mix-notation')
        
        const segmentClass = Array.from(cell.classList).find(cls => cls.startsWith('segment-'))
        expect(segmentClass).toBeDefined()
        
        const segment = segmentClass.replace('segment-', '')
        expect(validSegments).toContain(segment)
      })
    })

    test('renders mix-type cells with correct segment classes', () => {
      const { container } = render(<CamelotOutput camelotKey="6B" />)
      const typeCells = container.querySelectorAll('td.mix-type')
      
      expect(typeCells.length).toBeGreaterThan(0)
      
      typeCells.forEach((cell) => {
        expect(cell).toHaveClass('mix-type')
        
        const segmentClass = Array.from(cell.classList).find(cls => cls.startsWith('segment-'))
        expect(segmentClass).toBeDefined()
        
        const segment = segmentClass.replace('segment-', '')
        expect(validSegments).toContain(segment)
      })
    })

    test('applies segment class matching the camelot result key', () => {
      const { container } = render(<CamelotOutput camelotKey="3B" />)
      const resultCells = container.querySelectorAll('td.mix-type')
      
      resultCells.forEach((cell) => {
        const keyText = cell.textContent.trim()
        const segmentClass = Array.from(cell.classList).find(cls => cls.startsWith('segment-'))
        const segmentFromClass = segmentClass.replace('segment-', '')
        
        // Verify segment class matches the displayed key
        expect(keyText).toBe(segmentFromClass)
      })
    })

    test('all result rows have cells with segment classes', () => {
      const { container } = render(<CamelotOutput camelotKey="5A" />)
      const resultRows = container.querySelectorAll('tr.result')
      
      expect(resultRows.length).toBeGreaterThan(0)
      
      resultRows.forEach((row) => {
        const segmentedCells = row.querySelectorAll('[class*="segment-"]')
        // Each result row should have cells with segment classes (mix-notation and mix-type columns)
        expect(segmentedCells.length).toBeGreaterThan(0)
      })
    })
  })
})
