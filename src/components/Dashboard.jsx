import React, { useState } from 'react'
import { Plus, TrendingUp, Users, Award, BarChart3 } from 'lucide-react'

const Dashboard = ({ onViewChange, onPitchSelect }) => {
  const [pitches] = useState([
    {
      id: 1,
      title: 'EcoTech Solutions',
      lastModified: '2 days ago',
      credibilityScore: 85,
      stage: 'Seed',
    },
    {
      id: 2,
      title: 'HealthData AI',
      lastModified: '1 week ago',
      credibilityScore: 78,
      stage: 'Pre-Seed',
    }
  ])

  const stats = [
    { label: 'Active Pitches', value: '2', icon: BarChart3, color: 'text-primary' },
    { label: 'Avg. Score', value: '82', icon: Award, color: 'text-accent' },
    { label: 'Investor Matches', value: '12', icon: Users, color: 'text-purple-600' },
    { label: 'Practice Sessions', value: '8', icon: TrendingUp, color: 'text-orange-600' },
  ]

  const handleCreatePitch = () => {
    const newPitch = {
      id: Date.now(),
      title: 'New Pitch',
      problem: '',
      solution: '',
      market: '',
      team: '',
      financials: '',
      ask: '',
      credibilityScore: 0
    }
    onPitchSelect(newPitch)
    onViewChange('pitch-editor')
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent text-white rounded-xl p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">Welcome back, Founder!</h2>
        <p className="text-blue-100 mb-6">Ready to craft your next winning pitch?</p>
        <button 
          onClick={handleCreatePitch}
          className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          Create New Pitch
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg bg-gray-50 ${stat.color} mr-4`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-textSecondary">{stat.label}</p>
                  <p className="text-2xl font-bold text-textPrimary">{stat.value}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Pitches */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h3 className="text-xl font-semibold text-textPrimary mb-2 sm:mb-0">Your Pitches</h3>
          <button 
            onClick={handleCreatePitch}
            className="btn btn-primary flex items-center w-fit"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Pitch
          </button>
        </div>
        
        <div className="space-y-4">
          {pitches.map((pitch) => (
            <div 
              key={pitch.id}
              className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => {
                onPitchSelect(pitch)
                onViewChange('pitch-editor')
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="mb-3 sm:mb-0">
                  <h4 className="font-semibold text-textPrimary">{pitch.title}</h4>
                  <p className="text-sm text-textSecondary">Last modified {pitch.lastModified}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-sm text-textSecondary">Score</p>
                    <p className="text-lg font-bold text-accent">{pitch.credibilityScore}</p>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                    {pitch.stage}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <button 
          onClick={() => onViewChange('practice')}
          className="card hover:shadow-lg transition-shadow text-left"
        >
          <div className="flex items-center mb-4">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-lg mr-4">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h4 className="font-semibold text-textPrimary">Practice Mode</h4>
          </div>
          <p className="text-textSecondary">Perfect your delivery with AI coaching</p>
        </button>

        <button 
          onClick={() => onViewChange('investors')}
          className="card hover:shadow-lg transition-shadow text-left"
        >
          <div className="flex items-center mb-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-lg mr-4">
              <Users className="h-6 w-6" />
            </div>
            <h4 className="font-semibold text-textPrimary">Find Investors</h4>
          </div>
          <p className="text-textSecondary">Connect with relevant investors</p>
        </button>

        <button 
          onClick={() => onViewChange('credibility')}
          className="card hover:shadow-lg transition-shadow text-left"
        >
          <div className="flex items-center mb-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg mr-4">
              <Award className="h-6 w-6" />
            </div>
            <h4 className="font-semibold text-textPrimary">Credibility Check</h4>
          </div>
          <p className="text-textSecondary">Analyze and improve your pitch score</p>
        </button>
      </div>
    </div>
  )
}

export default Dashboard