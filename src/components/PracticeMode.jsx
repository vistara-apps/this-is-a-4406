import React, { useState, useRef, useEffect } from 'react'
import { Play, Pause, Square, Mic, MicOff } from 'lucide-react'
import AIResponseCard from './AIResponseCard'

const PracticeMode = ({ pitch }) => {
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [practiceTime, setPracticeTime] = useState(0)
  const [feedback, setFeedback] = useState(null)
  const [practiceScript, setPracticeScript] = useState('')
  const timerRef = useRef(null)

  useEffect(() => {
    if (pitch) {
      // Generate practice script from pitch content
      const script = generatePracticeScript(pitch)
      setPracticeScript(script)
    }
  }, [pitch])

  useEffect(() => {
    if (isRecording && !isPaused) {
      timerRef.current = setInterval(() => {
        setPracticeTime(prev => prev + 1)
      }, 1000)
    } else {
      clearInterval(timerRef.current)
    }

    return () => clearInterval(timerRef.current)
  }, [isRecording, isPaused])

  const generatePracticeScript = (pitch) => {
    if (!pitch) return "Please create a pitch first to start practicing."
    
    let script = `Hello, I'm here to present ${pitch.title}.\n\n`
    
    if (pitch.problem) script += `The Problem:\n${pitch.problem}\n\n`
    if (pitch.solution) script += `Our Solution:\n${pitch.solution}\n\n`
    if (pitch.market) script += `Market Opportunity:\n${pitch.market}\n\n`
    if (pitch.team) script += `Our Team:\n${pitch.team}\n\n`
    if (pitch.financials) script += `Financials:\n${pitch.financials}\n\n`
    if (pitch.ask) script += `Our Ask:\n${pitch.ask}\n\n`
    
    script += "Thank you for your time. I'm happy to answer any questions."
    
    return script
  }

  const handleStartRecording = () => {
    setIsRecording(true)
    setIsPaused(false)
    setPracticeTime(0)
    setFeedback(null)
  }

  const handlePauseResume = () => {
    setIsPaused(!isPaused)
  }

  const handleStopRecording = () => {
    setIsRecording(false)
    setIsPaused(false)
    
    // Generate AI feedback (simulated)
    const simulatedFeedback = generateFeedback(practiceTime)
    setFeedback({
      type: 'feedback',
      content: simulatedFeedback
    })
  }

  const generateFeedback = (duration) => {
    const minutes = Math.floor(duration / 60)
    const seconds = duration % 60
    
    let feedback = `Great practice session! Here's your feedback:\n\n`
    feedback += `⏱️ Duration: ${minutes}:${seconds.toString().padStart(2, '0')}\n\n`
    
    if (duration < 180) {
      feedback += `💡 Your pitch was quite brief. Consider expanding on key points to reach the ideal 3-5 minute range.`
    } else if (duration > 300) {
      feedback += `💡 Your pitch ran a bit long. Try to be more concise and focus on the most compelling points.`
    } else {
      feedback += `✅ Perfect timing! Your pitch length is ideal for most investor meetings.`
    }
    
    feedback += `\n\n📊 Areas to improve:\n• Practice smooth transitions between sections\n• Add more specific metrics and data\n• Work on confident delivery\n• Prepare for Q&A scenarios`
    
    return feedback
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-textPrimary mb-2">Practice Mode</h2>
        <p className="text-textSecondary">Perfect your pitch delivery with AI coaching</p>
      </div>

      {/* Practice Controls */}
      <div className="card text-center">
        <div className="mb-6">
          <div className="text-4xl font-bold text-primary mb-2">
            {formatTime(practiceTime)}
          </div>
          <p className="text-textSecondary">Practice Duration</p>
        </div>

        <div className="flex justify-center space-x-4 mb-6">
          {!isRecording ? (
            <button 
              onClick={handleStartRecording}
              className="btn btn-primary flex items-center px-6 py-3"
            >
              <Play className="h-5 w-5 mr-2" />
              Start Practice
            </button>
          ) : (
            <div className="flex space-x-4">
              <button 
                onClick={handlePauseResume}
                className="btn btn-secondary flex items-center px-6 py-3"
              >
                {isPaused ? (
                  <>
                    <Play className="h-5 w-5 mr-2" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="h-5 w-5 mr-2" />
                    Pause
                  </>
                )}
              </button>
              <button 
                onClick={handleStopRecording}
                className="btn btn-accent flex items-center px-6 py-3"
              >
                <Square className="h-5 w-5 mr-2" />
                Stop & Get Feedback
              </button>
            </div>
          )}
        </div>

        <div className="flex justify-center">
          <div className={`
            w-16 h-16 rounded-full flex items-center justify-center transition-colors
            ${isRecording && !isPaused ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-400'}
          `}>
            {isRecording && !isPaused ? <Mic className="h-8 w-8" /> : <MicOff className="h-8 w-8" />}
          </div>
        </div>
      </div>

      {/* Practice Script */}
      <div className="card">
        <h3 className="text-xl font-semibold text-textPrimary mb-4">Practice Script</h3>
        <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto">
          <pre className="text-textSecondary whitespace-pre-wrap font-sans leading-relaxed">
            {practiceScript}
          </pre>
        </div>
      </div>

      {/* AI Feedback */}
      {feedback && (
        <AIResponseCard 
          suggestion={feedback}
          onDismiss={() => setFeedback(null)}
        />
      )}

      {/* Practice Tips */}
      <div className="card">
        <h3 className="text-xl font-semibold text-textPrimary mb-4">Practice Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-start">
              <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p className="text-textSecondary">Maintain eye contact with your audience</p>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p className="text-textSecondary">Speak clearly and at a moderate pace</p>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p className="text-textSecondary">Use confident body language</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-start">
              <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p className="text-textSecondary">Practice transitions between sections</p>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p className="text-textSecondary">Prepare for common investor questions</p>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <p className="text-textSecondary">Keep within 3-5 minute timeframe</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PracticeMode