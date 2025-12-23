import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'flag-icons/css/flag-icons.min.css'
import { LocaleProvider } from './i18n/LocaleContext.jsx'
import { initMetricool } from './utils/metricool.js'

// Conditionally initialize Metricool based on env flags
const enableMetricool = import.meta.env.VITE_ENABLE_METRICOOL === 'true'
const metricoolHash = import.meta.env.VITE_METRICOOL_HASH
if (enableMetricool && metricoolHash) {
  initMetricool(metricoolHash)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LocaleProvider>
      <App />
    </LocaleProvider>
  </StrictMode>,
)
