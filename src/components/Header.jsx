import React from 'react'
import { Menu, Bell, User } from 'lucide-react'

const Header = ({ onMenuClick }) => {
  return (
    <header className="bg-surface border-b border-border sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        <div className="flex items-center">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100"
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex items-center ml-2 lg:ml-0">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <h1 className="text-xl font-bold text-textPrimary">PitchCraft AI</h1>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-md hover:bg-gray-100 relative">
            <Bell className="h-5 w-5 text-textSecondary" />
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-accent rounded-full"></span>
          </button>
          <button className="p-2 rounded-md hover:bg-gray-100">
            <User className="h-5 w-5 text-textSecondary" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header