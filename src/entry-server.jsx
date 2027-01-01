import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// Used only during the build (scripts/prerender.js) to turn the page into plain HTML.
export const render = () =>
  renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
