import {
    ChevronLeft,
    ChevronRight,
    FolderOpen,
    Image,
    Settings,
    Sparkles,
    User,
    Workflow
} from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const navItems = [
    { to: '/editor', icon: Workflow, label: 'Editor' },
    { to: '/gallery', icon: Image, label: 'Gallery' },
    { to: '/workflows', icon: FolderOpen, label: 'Workflows' },
]

export default function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false)

    return (
        <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                <div className="logo">
                    <div className="logo-icon">
                        <Sparkles size={20} />
                    </div>
                    {!isCollapsed && <span className="logo-text">GenImage</span>}
                </div>
                <button
                    className="sidebar-toggle"
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                </button>
            </div>

            <nav className="sidebar-nav">
                {navItems.map(({ to, icon: Icon, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) =>
                            `nav-item ${isActive ? 'active' : ''}`
                        }
                        title={isCollapsed ? label : ''}
                    >
                        <Icon size={18} />
                        {!isCollapsed && <span>{label}</span>}
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button className="nav-item" title={isCollapsed ? 'Settings' : ''}>
                    <Settings size={18} />
                    {!isCollapsed && <span>Settings</span>}
                </button>
                {!isCollapsed && (
                    <button className="sidebar-user">
                        <div className="user-avatar">
                            <User size={16} />
                        </div>
                        <div className="user-info">
                            <span className="user-name">Guest User</span>
                            <span className="user-role">Free Plan</span>
                        </div>
                    </button>
                )}
                {isCollapsed && (
                    <button className="nav-item" title="User">
                        <User size={18} />
                    </button>
                )}
            </div>
        </aside>
    )
}
