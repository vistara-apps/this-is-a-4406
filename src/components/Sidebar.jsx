import React from 'react'
import { 
  LayoutDashboard, 
  Edit3, 
  Mic, 
  Users, 
  Award,
  X
} from 'lucide-react'

const Sidebar = ({ isOpen, currentView, onViewChange, onClose }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pitch-editor', label: 'Pitch Editor', icon: Edit3 },
    { id: 'practice', label: 'Practice Mode', icon: Mic },
    { id: 'investors', label: 'Investor Match', icon: Users },
    { id: 'credibility', label: 'Credibility Score', icon: Award },
  ]

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed top-16 left-0 z-40 w-64 h-[calc(100vh-4rem)] bg-surface border-r border-border
        transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between p-4 lg:hidden">
          <span className="font-semibold text-textPrimary">Menu</span>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-gray-100">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <nav className="px-4 py-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => {
                  onViewChange(item.id)
                  onClose()
                }}
                className={`
                  w-full flex items-center px-3 py-2 rounded-md text-left transition-colors
                  ${currentView === item.id 
                    ? 'bg-primary text-white' 
                    : 'text-textSecondary hover:bg-gray-100 hover:text-textPrimary'
                  }
                `}
              >
                <Icon className="h-5 w-5 mr-3" />
                {item.label}
              </button>
            )
          })}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar