import React, { useState, useEffect } from 'react'
import { TrendingUp, CheckCircle, AlertCircle, Lightbulb } from 'lucide-react'

const CredibilityScore = ({ pitch }) => {
  const [scoreBreakdown, setScoreBreakdown] = useState(null)
  const [recommendations, setRecommendations] = useState([])

  useEffect(() => {
    if (pitch) {
      calculateCredibilityScore(pitch)
    }
  }, [pitch])

  const calculateCredibilityScore = (pitch) => {
    const sections = [
      { id: 'problem', label: 'Problem Definition', weight: 20 },
      { id: 'solution', label: 'Solution Clarity', weight: 25 },
      { id: 'market', label: 'Market Analysis', weight: 20 },
      { id: 'team', label: 'Team Strength', weight: 15 },
      { id: 'financials', label: 'Financial Projections', weight: 15 },
      { id: 'ask', label: 'Clear Ask', weight: 5 }
    ]

    let totalScore = 0
    const breakdown = sections.map(section => {
      const content = pitch[section.id] || ''
      let sectionScore = 0

      // Basic scoring based on content length and quality indicators
      if (content.length > 50) sectionScore += 40
      if (content.length > 150) sectionScore += 30
      if (content.includes('$') || content.includes('%')) sectionScore += 15
      if (content.split(' ').length > 30) sectionScore += 15

      sectionScore = Math.min(sectionScore, 100)
      totalScore += (sectionScore * section.weight) / 100

      return {
        ...section,
        score: sectionScore,
        status: sectionScore >= 70 ? 'good' : sectionScore >= 40 ? 'fair' : 'needs-work'
      }
    })

    setScoreBreakdown({
      totalScore: Math.round(totalScore),
      sections: breakdown
    })

    // Generate recommendations
    const recs = generateRecommendations(breakdown)
    setRecommendations(recs)
  }

  const generateRecommendations = (sections) => {
    const recommendations = []

    sections.forEach(section => {
      if (section.score < 70) {
        switch (section.id) {
          case 'problem':
            recommendations.push({
              category: 'Problem Definition',
              suggestion: 'Add specific statistics, customer pain points, and market size to strengthen your problem statement.',
              priority: 'high'
            })
            break
          case 'solution':
            recommendations.push({
              category: 'Solution Clarity',
              suggestion: 'Include technical details, unique value proposition, and competitive advantages.',
              priority: 'high'
            })
            break
          case 'market':
            recommendations.push({
              category: 'Market Analysis',
              suggestion: 'Provide Total Addressable Market (TAM), target customer segments, and go-to-market strategy.',
              priority: 'medium'
            })
            break
          case 'team':
            recommendations.push({
              category: 'Team Strength',
              suggestion: 'Highlight relevant experience, previous successes, and key advisor relationships.',
              priority: 'medium'
            })
            break
          case 'financials':
            recommendations.push({
              category: 'Financial Projections',
              suggestion: 'Include revenue projections, key metrics, unit economics, and funding milestones.',
              priority: 'high'
            })
            break
          case 'ask':
            recommendations.push({
              category: 'Clear Ask',
              suggestion: 'Specify exact funding amount, use of funds, and expected timeline.',
              priority: 'low'
            })
            break
        }
      }
    })

    return recommendations
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'good':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'fair':
        return <AlertCircle className="h-5 w-5 text-yellow-600" />
      default:
        return <AlertCircle className="h-5 w-5 text-red-600" />
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50'
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50'
      default:
        return 'border-l-green-500 bg-green-50'
    }
  }

  if (!pitch) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-textPrimary mb-2">No pitch to analyze</h3>
          <p className="text-textSecondary">Create or select a pitch to see your credibility score</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-textPrimary mb-2">Credibility Score</h2>
        <p className="text-textSecondary">Objective analysis of your pitch strength</p>
      </div>

      {scoreBreakdown && (
        <>
          {/* Overall Score */}
          <div className="card text-center">
            <div className="mb-4">
              <div className={`text-6xl font-bold mb-2 ${getScoreColor(scoreBreakdown.totalScore)}`}>
                {scoreBreakdown.totalScore}
              </div>
              <p className="text-textSecondary">Overall Credibility Score</p>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
              <div 
                className={`h-3 rounded-full transition-all duration-500 ${
                  scoreBreakdown.totalScore >= 80 ? 'bg-green-500' :
                  scoreBreakdown.totalScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${scoreBreakdown.totalScore}%` }}
              ></div>
            </div>
            
            <p className="text-sm text-textSecondary">
              {scoreBreakdown.totalScore >= 80 ? 'Excellent! Your pitch is investor-ready.' :
               scoreBreakdown.totalScore >= 60 ? 'Good foundation. Some improvements recommended.' :
               'Needs work. Focus on the key recommendations below.'}
            </p>
          </div>

          {/* Section Breakdown */}
          <div className="card">
            <h3 className="text-xl font-semibold text-textPrimary mb-6">Section Analysis</h3>
            <div className="space-y-4">
              {scoreBreakdown.sections.map((section) => (
                <div key={section.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    {getStatusIcon(section.status)}
                    <div className="ml-3">
                      <p className="font-medium text-textPrimary">{section.label}</p>
                      <p className="text-sm text-textSecondary">Weight: {section.weight}%</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-bold ${getScoreColor(section.score)}`}>
                      {section.score}/100
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          {recommendations.length > 0 && (
            <div className="card">
              <div className="flex items-center mb-6">
                <Lightbulb className="h-6 w-6 text-yellow-600 mr-3" />
                <h3 className="text-xl font-semibold text-textPrimary">Improvement Recommendations</h3>
              </div>
              
              <div className="space-y-4">
                {recommendations.map((rec, index) => (
                  <div key={index} className={`border-l-4 p-4 rounded-r-lg ${getPriorityColor(rec.priority)}`}>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-textPrimary">{rec.category}</h4>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        rec.priority === 'high' ? 'bg-red-100 text-red-800' :
                        rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {rec.priority} priority
                      </span>
                    </div>
                    <p className="text-textSecondary">{rec.suggestion}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Industry Benchmarks */}
          <div className="card">
            <h3 className="text-xl font-semibold text-textPrimary mb-6">Industry Benchmarks</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-600">85+</p>
                <p className="text-sm text-green-700">Investor Ready</p>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <p className="text-2xl font-bold text-yellow-600">65-84</p>
                <p className="text-sm text-yellow-700">Good Foundation</p>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <p className="text-2xl font-bold text-red-600">&lt;65</p>
                <p className="text-sm text-red-700">Needs Improvement</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default CredibilityScore