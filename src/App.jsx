import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import PitchEditor from './components/PitchEditor'
import PracticeMode from './components/PracticeMode'
import InvestorMatch from './components/InvestorMatch'
import CredibilityScore from './components/CredibilityScore'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentPitch, setCurrentPitch] = useState(null)

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onViewChange={setCurrentView} onPitchSelect={setCurrentPitch} />
      case 'pitch-editor':
        return <PitchEditor pitch={currentPitch} onPitchUpdate={setCurrentPitch} />
      case 'practice':
        return <PracticeMode pitch={currentPitch} />
      case 'investors':
        return <InvestorMatch pitch={currentPitch} />
      case 'credibility':
        return <CredibilityScore pitch={currentPitch} />
      default:
        return <Dashboard onViewChange={setCurrentView} onPitchSelect={setCurrentPitch} />
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex">
        <Sidebar 
          isOpen={sidebarOpen}
          currentView={currentView}
          onViewChange={setCurrentView}
          onClose={() => setSidebarOpen(false)}
        />
        
        <main className="flex-1 lg:ml-64">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {renderCurrentView()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App