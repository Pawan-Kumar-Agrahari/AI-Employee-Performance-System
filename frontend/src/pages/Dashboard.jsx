import { useState, useEffect } from 'react';
import API from '../api';
import { Users, Target, Activity, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    avgPerformance: 0,
    topDepartment: '-',
    highPerformers: 0
  });
  const [recentEmployees, setRecentEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const { data } = await API.get('/employees');
      
      if (data && data.length > 0) {
        const total = data.length;
        const avg = data.reduce((acc, curr) => acc + curr.performanceScore, 0) / total;
        const highPerf = data.filter(e => e.performanceScore >= 85).length;
        
        const depts = data.reduce((acc, curr) => {
          acc[curr.department] = (acc[curr.department] || 0) + 1;
          return acc;
        }, {});
        const topDept = Object.keys(depts).reduce((a, b) => depts[a] > depts[b] ? a : b);

        setStats({
          totalEmployees: total,
          avgPerformance: avg.toFixed(1),
          topDepartment: topDept,
          highPerformers: highPerf
        });
        setRecentEmployees(data.slice(0, 5));
      }
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div></div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <Link to="/add-employee" className="btn-primary py-2 px-4 text-sm">Add New Employee</Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 border-l-4 border-l-primary">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Employees</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.totalEmployees}</h3>
            </div>
            <div className="p-3 bg-indigo-50 rounded-lg text-primary"><Users size={24} /></div>
          </div>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-secondary">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 font-medium">Avg Performance</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.avgPerformance}%</h3>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg text-secondary"><Activity size={24} /></div>
          </div>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-purple-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 font-medium">Top Performers</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.highPerformers}</h3>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg text-purple-600"><TrendingUp size={24} /></div>
          </div>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-orange-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 font-medium">Top Department</p>
              <h3 className="text-xl font-bold text-gray-900 mt-2">{stats.topDepartment}</h3>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg text-orange-600"><Target size={24} /></div>
          </div>
        </div>
      </div>

      {/* Recent Employees List */}
      <div className="glass-card p-6 mt-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-900">Recent Employees</h2>
          <Link to="/employees" className="text-sm font-medium text-primary hover:underline">View All</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-3 text-sm font-semibold text-gray-600">Name</th>
                <th className="py-3 text-sm font-semibold text-gray-600">Department</th>
                <th className="py-3 text-sm font-semibold text-gray-600">Score</th>
                <th className="py-3 text-sm font-semibold text-gray-600">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentEmployees.map((emp) => (
                <tr key={emp._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 font-medium text-gray-900">{emp.name}</td>
                  <td className="py-4 text-gray-600">
                    <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium">{emp.department}</span>
                  </td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${emp.performanceScore >= 80 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {emp.performanceScore}%
                    </span>
                  </td>
                  <td className="py-4">
                    <Link to={`/employees/${emp._id}`} className="text-primary hover:text-indigo-800 text-sm font-medium">Details</Link>
                  </td>
                </tr>
              ))}
              {recentEmployees.length === 0 && (
                <tr>
                  <td colSpan="4" className="py-8 text-center text-gray-500">No employees found. Add one to get started.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
