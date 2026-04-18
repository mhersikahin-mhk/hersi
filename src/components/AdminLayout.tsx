import React from 'react';
import { useAuth } from '@/src/contexts/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  BarChart, 
  Home, 
  LogOut, 
  PlusCircle,
  Settings,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { auth } from '@/src/lib/firebase';
import { motion, AnimatePresence } from 'motion/react';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  React.useEffect(() => {
    if (!loading && !isAdmin) {
      navigate('/');
    }
  }, [isAdmin, loading, navigate]);

  if (loading) return <div className="flex h-screen items-center justify-center">Loading...</div>;
  if (!isAdmin) return null;

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { name: 'Content Manager', icon: FileText, path: '/admin/posts' },
    { name: 'Subscribers', icon: Users, path: '/admin/subscribers' },
    { name: 'Analytics', icon: BarChart, path: '/admin/analytics' },
    { name: 'Settings', icon: Settings, path: '/admin/settings' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside 
        className={`fixed left-0 top-0 z-40 h-screen transition-all duration-300 bg-slate-900 text-white fill-current border-r border-slate-800 ${isSidebarOpen ? 'w-64' : 'w-20'}`}
      >
        <div className="flex h-16 items-center justify-between px-6 border-b border-slate-800">
           <span className={`font-bold transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 hidden'}`}>
             Admin Portal
           </span>
           <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
             {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
           </Button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:bg-slate-800 ${isActive ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {isSidebarOpen && <span className="font-medium">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-4 w-full px-4 space-y-2">
          <Link to="/" className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-400 hover:bg-slate-800 transition-all">
            <Home className="h-5 w-5 shrink-0" />
            {isSidebarOpen && <span className="font-medium">View Website</span>}
          </Link>
          <button 
            onClick={() => auth.signOut()}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {isSidebarOpen && <span className="font-medium">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-grow transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <header className="sticky top-0 z-30 flex h-16 items-center border-b bg-white/80 backdrop-blur-md px-8 justify-between shadow-sm">
           <h2 className="text-lg font-semibold text-slate-800">Control Center</h2>
           <div className="flex items-center gap-4">
             <Link to="/admin">
               <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                 <PlusCircle className="mr-2 h-4 w-4" /> New Post
               </Button>
             </Link>
           </div>
        </header>
        <div className="p-8">
           <motion.div
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.3 }}
           >
             {children}
           </motion.div>
        </div>
      </main>
    </div>
  );
}
