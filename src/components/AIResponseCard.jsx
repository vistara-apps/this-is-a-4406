import React from 'react'
import { Check, X, Lightbulb, MessageCircle } from 'lucide-react'

const AIResponseCard = ({ suggestion, onApply, onDismiss }) => {
  const { type, content, section } = suggestion

  const getIcon = () => {
    switch (type) {
      case 'suggestion':
        return <Lightbulb className="h-5 w-5 text-yellow-600" />
      case 'feedback':
        return <MessageCircle className="h-5 w-5 text-blue-600" />
      default:
        return <Lightbulb className="h-5 w-5 text-yellow-600" />
    }
  }

  const getTitle = () => {
    switch (type) {
      case 'suggestion':
        return `AI Suggestion for ${section}`
      case 'feedback':
        return 'AI Feedback'
      default:
        return 'AI Response'
    }
  }

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 animate-slide-up">
      <div className="flex items-start">
        <div className="flex-shrink-0 mr-3">
          {getIcon()}
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-textPrimary mb-2">{getTitle()}</h4>
          <p className="text-textSecondary mb-4 leading-relaxed">{content}</p>
          
          {type === 'suggestion' && (
            <div className="flex flex-col sm:flex-row gap-2">
              <button 
                onClick={() => onApply(content)}
                className="btn btn-primary flex items-center justify-center"
              >
                <Check className="h-4 w-4 mr-2" />
                Apply Suggestion
              </button>
              <button 
                onClick={onDismiss}
                className="btn btn-secondary flex items-center justify-center"
              >
                <X className="h-4 w-4 mr-2" />
                Dismiss
              </button>
            </div>
          )}
          
          {type === 'feedback' && (
            <button 
              onClick={onDismiss}
              className="btn btn-secondary flex items-center"
            >
              <X className="h-4 w-4 mr-2" />
              Got it
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default AIResponseCard