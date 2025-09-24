import React, { useState, useEffect } from 'react'
import { Search, Filter, Star, ExternalLink, Mail } from 'lucide-react'

const InvestorMatch = ({ pitch }) => {
  const [investors, setInvestors] = useState([])
  const [filteredInvestors, setFilteredInvestors] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStage, setSelectedStage] = useState('all')
  const [selectedIndustry, setSelectedIndustry] = useState('all')

  useEffect(() => {
    // Mock investor data
    const mockInvestors = [
      {
        id: 1,
        name: 'Sarah Chen',
        firm: 'TechVenture Capital',
        focusIndustries: ['SaaS', 'AI', 'FinTech'],
        stageFocus: 'Seed',
        thesis: 'Early-stage B2B software companies with strong product-market fit',
        matchScore: 92,
        avatar: 'SC',
        portfolio: 15,
        website: 'techventure.com'
      },
      {
        id: 2,
        name: 'Marcus Rodriguez',
        firm: 'Green Valley Partners',
        focusIndustries: ['CleanTech', 'AgTech', 'Sustainability'],
        stageFocus: 'Series A',
        thesis: 'Climate-focused startups with scalable technology solutions',
        matchScore: 88,
        avatar: 'MR',
        portfolio: 23,
        website: 'greenvalley.vc'
      },
      {
        id: 3,
        name: 'Jennifer Park',
        firm: 'HealthTech Ventures',
        focusIndustries: ['HealthTech', 'MedTech', 'Biotech'],
        stageFocus: 'Pre-Seed',
        thesis: 'Digital health solutions improving patient outcomes',
        matchScore: 85,
        avatar: 'JP',
        portfolio: 18,
        website: 'healthtech.vc'
      },
      {
        id: 4,
        name: 'David Kim',
        firm: 'Future Fund',
        focusIndustries: ['AI', 'Robotics', 'IoT'],
        stageFocus: 'Seed',
        thesis: 'AI-first companies building the future of work',
        matchScore: 91,
        avatar: 'DK',
        portfolio: 31,
        website: 'futurefund.com'
      }
    ]
    
    setInvestors(mockInvestors)
    setFilteredInvestors(mockInvestors)
  }, [])

  useEffect(() => {
    let filtered = investors

    if (searchTerm) {
      filtered = filtered.filter(investor => 
        investor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        investor.firm.toLowerCase().includes(searchTerm.toLowerCase()) ||
        investor.focusIndustries.some(industry => 
          industry.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    }

    if (selectedStage !== 'all') {
      filtered = filtered.filter(investor => investor.stageFocus === selectedStage)
    }

    if (selectedIndustry !== 'all') {
      filtered = filtered.filter(investor => 
        investor.focusIndustries.includes(selectedIndustry)
      )
    }

    // Sort by match score
    filtered.sort((a, b) => b.matchScore - a.matchScore)
    
    setFilteredInvestors(filtered)
  }, [searchTerm, selectedStage, selectedIndustry, investors])

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-100'
    if (score >= 80) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const handleConnect = (investor) => {
    alert(`Connection request sent to ${investor.name}! They will be notified of your interest.`)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-textPrimary mb-2">Investor Matching</h2>
        <p className="text-textSecondary">Find investors who align with your startup's vision</p>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search investors, firms, or industries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              className="input"
            >
              <option value="all">All Stages</option>
              <option value="Pre-Seed">Pre-Seed</option>
              <option value="Seed">Seed</option>
              <option value="Series A">Series A</option>
            </select>
            
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="input"
            >
              <option value="all">All Industries</option>
              <option value="SaaS">SaaS</option>
              <option value="AI">AI</option>
              <option value="FinTech">FinTech</option>
              <option value="HealthTech">HealthTech</option>
              <option value="CleanTech">CleanTech</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-textSecondary">
          Found {filteredInvestors.length} matching investors
        </p>
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-textSecondary" />
          <span className="text-sm text-textSecondary">Sorted by match score</span>
        </div>
      </div>

      {/* Investor Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredInvestors.map((investor) => (
          <div key={investor.id} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold mr-4">
                  {investor.avatar}
                </div>
                <div>
                  <h3 className="font-semibold text-textPrimary">{investor.name}</h3>
                  <p className="text-textSecondary">{investor.firm}</p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getScoreColor(investor.matchScore)}`}>
                {investor.matchScore}% match
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div>
                <p className="text-sm font-medium text-textPrimary mb-1">Focus Areas</p>
                <div className="flex flex-wrap gap-2">
                  {investor.focusIndustries.map((industry) => (
                    <span key={industry} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-textPrimary mb-1">Investment Thesis</p>
                <p className="text-sm text-textSecondary">{investor.thesis}</p>
              </div>
              
              <div className="flex items-center justify-between text-sm text-textSecondary">
                <span>Stage: {investor.stageFocus}</span>
                <span>Portfolio: {investor.portfolio} companies</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <button 
                onClick={() => handleConnect(investor)}
                className="btn btn-primary flex items-center justify-center flex-1"
              >
                <Mail className="h-4 w-4 mr-2" />
                Request Introduction
              </button>
              <button className="btn btn-secondary flex items-center justify-center">
                <ExternalLink className="h-4 w-4 mr-2" />
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredInvestors.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-textPrimary mb-2">No investors found</h3>
          <p className="text-textSecondary">Try adjusting your search criteria or filters</p>
        </div>
      )}
    </div>
  )
}

export default InvestorMatch