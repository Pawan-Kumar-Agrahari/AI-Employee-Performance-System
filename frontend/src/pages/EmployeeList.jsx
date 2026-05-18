import { useState, useEffect } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';
import { Search, Filter, Edit, Eye, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [department, setDepartment] = useState('');
  
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      let query = '/employees?';
      if (searchTerm) query += `search=${searchTerm}&`;
      if (department) query += `department=${department}&`;
      
      const { data } = await API.get(query);
      setEmployees(data);
    } catch (error) {
      toast.error('Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [searchTerm, department]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await API.delete(`/employees/${id}`);
        setEmployees(employees.filter(emp => emp._id !== id));
        toast.success('Employee deleted successfully');
      } catch (error) {
        toast.error('Failed to delete employee');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Manage Employees</h1>
        <Link to="/add-employee" className="btn-primary">Add New Employee</Link>
      </div>

      <div className="glass-card p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by name..." 
              className="input-field pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 min-w-[200px]">
            <div className="relative flex-1">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <select 
                className="input-field pl-10 appearance-none"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <option value="">All Departments</option>
                <option value="Engineering">Engineering</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Design">Design</option>
                <option value="Development">Development</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="p-12 flex justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="py-4 px-6 text-sm font-semibold text-gray-600">Employee</th>
                  <th className="py-4 px-6 text-sm font-semibold text-gray-600">Department</th>
                  <th className="py-4 px-6 text-sm font-semibold text-gray-600">Experience</th>
                  <th className="py-4 px-6 text-sm font-semibold text-gray-600">Score</th>
                  <th className="py-4 px-6 text-sm font-semibold text-gray-600 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp._id} className="border-b border-gray-100 hover:bg-indigo-50/50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="font-medium text-gray-900">{emp.name}</div>
                      <div className="text-sm text-gray-500">{emp.email}</div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">
                        {emp.department}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-600">{emp.experience} Years</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-gray-200 rounded-full h-2 max-w-[80px]">
                          <div 
                            className={`h-2 rounded-full ${emp.performanceScore >= 80 ? 'bg-green-500' : emp.performanceScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                            style={{ width: `${emp.performanceScore}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{emp.performanceScore}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end gap-3">
                        <Link to={`/employees/${emp._id}`} className="text-blue-500 hover:text-blue-700 transition-colors" title="View details & AI">
                          <Eye size={18} />
                        </Link>
                        <Link to={`/edit-employee/${emp._id}`} className="text-emerald-500 hover:text-emerald-700 transition-colors" title="Edit">
                          <Edit size={18} />
                        </Link>
                        <button onClick={() => handleDelete(emp._id)} className="text-red-500 hover:text-red-700 transition-colors" title="Delete">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {employees.length === 0 && (
                  <tr>
                    <td colSpan="5" className="py-12 text-center text-gray-500">
                      No employees match your search criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeList;
