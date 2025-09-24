import React, { useState, useEffect } from 'react'
import { Save, Lightbulb, RefreshCw } from 'lucide-react'
import AIResponseCard from './AIResponseCard'
import { generateAISuggestion } from '../services/aiService'

const PitchEditor = ({ pitch, onPitchUpdate }) => {
  const [currentPitch, setCurrentPitch] = useState(pitch || {
    title: 'New Pitch',
    problem: '',
    solution: '',
    market: '',
    team: '',
    financials: '',
    ask: '',
    credibilityScore: 0
  })
  
  const [activeSection, setActiveSection] = useState('problem')
  const [aiSuggestion, setAiSuggestion] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const sections = [
    { id: 'problem', label: 'Problem', placeholder: 'Describe the problem you\'re solving...' },
    { id: 'solution', label: 'Solution', placeholder: 'Explain your solution...' },
    { id: 'market', label: 'Market', placeholder: 'Define your target market...' },
    { id: 'team', label: 'Team', placeholder: 'Introduce your team...' },
    { id: 'financials', label: 'Financials', placeholder: 'Share your financial projections...' },
    { id: 'ask', label: 'Ask', placeholder: 'What are you asking for?' }
  ]

  useEffect(() => {
    if (pitch) {
      setCurrentPitch(pitch)
    }
  }, [pitch])

  const handleInputChange = (section, value) => {
    const updatedPitch = { ...currentPitch, [section]: value }
    setCurrentPitch(updatedPitch)
    onPitchUpdate(updatedPitch)
  }

  const handleSave = () => {
    // Calculate credibility score based on completion
    const completedSections = Object.values(currentPitch).filter(value => 
      typeof value === 'string' && value.trim().length > 0
    ).length
    const score = Math.round((completedSections / 6) * 100)
    
    const updatedPitch = { ...currentPitch, credibilityScore: score }
    setCurrentPitch(updatedPitch)
    onPitchUpdate(updatedPitch)
    
    // Show success message (simplified)
    alert('Pitch saved successfully!')
  }

  const handleGenerateAI = async () => {
    if (!currentPitch[activeSection]?.trim()) {
      alert('Please add some content first to get AI suggestions')
      return
    }

    setIsGenerating(true)
    try {
      const suggestion = await generateAISuggestion(activeSection, currentPitch[activeSection])
      setAiSuggestion({
        type: 'suggestion',
        content: suggestion,
        section: activeSection
      })
    } catch (error) {
      console.error('AI generation error:', error)
      setAiSuggestion({
        type: 'suggestion',
        content: 'AI suggestions are currently unavailable. Please try again later.',
        section: activeSection
      })
    }
    setIsGenerating(false)
  }

  const currentSection = sections.find(s => s.id === activeSection)

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <input
            type="text"
            value={currentPitch.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            className="text-2xl font-bold bg-transparent border-none outline-none focus:ring-0 p-0 text-textPrimary"
            placeholder="Pitch Title"
          />
          <p className="text-textSecondary mt-1">Credibility Score: {currentPitch.credibilityScore}/100</p>
        </div>
        <button onClick={handleSave} className="btn btn-primary flex items-center mt-4 sm:mt-0">
          <Save className="h-4 w-4 mr-2" />
          Save Pitch
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Section Navigation */}
        <div className="lg:col-span-1">
          <div className="card">
            <h3 className="font-semibold text-textPrimary mb-4">Pitch Sections</h3>
            <nav className="space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`
                    w-full text-left px-3 py-2 rounded-md transition-colors
                    ${activeSection === section.id 
                      ? 'bg-primary text-white' 
                      : 'text-textSecondary hover:bg-gray-100'
                    }
                  `}
                >
                  <div className="flex items-center justify-between">
                    <span>{section.label}</span>
                    {currentPitch[section.id]?.trim() && (
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                    )}
                  </div>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content Editor */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-textPrimary">
                {currentSection?.label}
              </h3>
              <button 
                onClick={handleGenerateAI}
                disabled={isGenerating}
                className="btn btn-secondary flex items-center"
              >
                {isGenerating ? (
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Lightbulb className="h-4 w-4 mr-2" />
                )}
                {isGenerating ? 'Generating...' : 'AI Suggest'}
              </button>
            </div>
            
            <textarea
              value={currentPitch[activeSection] || ''}
              onChange={(e) => handleInputChange(activeSection, e.target.value)}
              placeholder={currentSection?.placeholder}
              className="textarea min-h-[200px]"
              rows={8}
            />
          </div>

          {/* AI Suggestions */}
          {aiSuggestion && (
            <AIResponseCard 
              suggestion={aiSuggestion}
              onApply={(content) => {
                handleInputChange(activeSection, content)
                setAiSuggestion(null)
              }}
              onDismiss={() => setAiSuggestion(null)}
            />
          )}

          {/* Progress Indicator */}
          <div className="card">
            <h4 className="font-semibold text-textPrimary mb-3">Completion Progress</h4>
            <div className="space-y-2">
              {sections.map((section) => (
                <div key={section.id} className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-3 ${
                    currentPitch[section.id]?.trim() ? 'bg-accent' : 'bg-gray-300'
                  }`}></div>
                  <span className={`text-sm ${
                    currentPitch[section.id]?.trim() ? 'text-textPrimary' : 'text-textSecondary'
                  }`}>
                    {section.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PitchEditor