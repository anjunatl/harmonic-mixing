// setupTests.js
import "@testing-library/jest-dom";

// Nivo's CommonJS build does not load under Jest, and jsdom has no layout for
// the chart to draw into. Circle behavior needs a real browser to test.
jest.mock('@nivo/sunburst', () => ({ ResponsiveSunburst: () => null }));
