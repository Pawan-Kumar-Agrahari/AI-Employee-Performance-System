import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, BarChart3, Settings } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Employees', path: '/employees', icon: <Users size={20} /> },
    { name: 'Add Employee', path: '/add-employee', icon: <UserPlus size={20} /> },
    { name: 'Analytics', path: '/analytics', icon: <BarChart3 size={20} /> }
  ];

  return (
    <aside className="w-64 bg-white/80 backdrop-blur-md border-r border-gray-200 min-h-[calc(100vh-4rem)] p-4 hidden md:block">
      <div className="space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${
                isActive 
                  ? 'bg-indigo-50 text-primary' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {item.icon}
              {item.name}
            </Link>
          )
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
