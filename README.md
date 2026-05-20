Harmonic Mixing
================================================================================

A JavaScript tool to help you find music while djing

Development
--------------------------------------------------------------------------------

## Setup

* `npm install` to install the dependencies

## Development

* `npm run dev` to start the dev environment
* `npm run build` to get a production build
* `npm run test` to run the Jest unit tests in watch mode

## Unit Tests

* `npm run ci` to run the Jest unit tests & generate a code coverage report
* `npm run coverage` to see the code coverage report

## Browser Tests

* `npx playwright install` to install Playwright test browsers
* `npm run test:visual` to run Playwright tests
* `npm run test:visual:ui` to run Playwright tests with Playwright viewer
* `npm run test:visual:update` to update Playwright screenshots used for verification

## Todo

* [x] Tests!
* [x] Add natural key representation
* [ ] Add Traktor key representation

## Things picked up along the way

* [Good commit messages matter](https://chris.beams.io/posts/git-commit/)
* [Uncovered Line #s in jest output is not a count, it's a list](https://github.com/istanbuljs/nyc/issues/35#issuecomment-121008298)
* [React's lifecycle methods](https://engineering.musefind.com/react-lifecycle-methods-how-and-when-to-use-them-2111a1b692b1)
* [Testing with Enzyme](https://blog.bitsrc.io/how-to-test-react-components-using-jest-and-enzyme-fab851a43875)
