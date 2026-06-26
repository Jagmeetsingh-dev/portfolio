import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { loadWebezioAnalytics } from './lib/webezio'

// Send page views into the Webezio Labs Analytics tab (no-ops without a key).
loadWebezioAnalytics()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
