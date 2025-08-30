import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Users, Building2, Clock, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import axios from 'axios';

interface DashboardStats {
  totalStudents: number;
  totalCompanies: number;
  pendingCompanies: number;
  approvedCompanies: number;
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="flex items-center justify-center min-h-screen -mt-16">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
            <p className="text-lg text-gray-600">Overview of Udyoga Mela platform</p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center">
                <Users className="h-12 w-12 text-blue-600 bg-blue-100 p-3 rounded-lg" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Students</p>
                  <p className="text-2xl font-bold text-gray-900">{stats?.totalStudents || 0}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center">
                <Building2 className="h-12 w-12 text-indigo-600 bg-indigo-100 p-3 rounded-lg" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Companies</p>
                  <p className="text-2xl font-bold text-gray-900">{stats?.totalCompanies || 0}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center">
                <Clock className="h-12 w-12 text-yellow-600 bg-yellow-100 p-3 rounded-lg" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pending Reviews</p>
                  <p className="text-2xl font-bold text-gray-900">{stats?.pendingCompanies || 0}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center">
                <CheckCircle className="h-12 w-12 text-green-600 bg-green-100 p-3 rounded-lg" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Approved Companies</p>
                  <p className="text-2xl font-bold text-gray-900">{stats?.approvedCompanies || 0}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Link
              to="/admin-companies"
              className="group bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600">
                    Manage Companies
                  </h3>
                  <p className="text-gray-600 mt-1">Review and approve company applications</p>
                  {stats && stats.pendingCompanies > 0 && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 mt-2">
                      {stats.pendingCompanies} pending review{stats.pendingCompanies > 1 ? 's' : ''}
                    </span>
                  )}
                </div>
                <Building2 className="h-8 w-8 text-indigo-600 group-hover:scale-110 transition-transform" />
              </div>
            </Link>

            <Link
              to="/admin-students"
              className="group bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">
                    Manage Students
                  </h3>
                  <p className="text-gray-600 mt-1">View and manage student registrations</p>
                </div>
                <Users className="h-8 w-8 text-blue-600 group-hover:scale-110 transition-transform" />
              </div>
            </Link>
          </div>

          {/* Overview Chart Placeholder */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Platform Overview</h2>
              <BarChart3 className="h-6 w-6 text-gray-400" />
            </div>

            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">{stats?.totalStudents || 0}</p>
                <p className="text-sm text-blue-800 mt-1">Registered Students</p>
              </div>
              
              <div className="p-4 bg-indigo-50 rounded-lg">
                <p className="text-2xl font-bold text-indigo-600">{stats?.approvedCompanies || 0}</p>
                <p className="text-sm text-indigo-800 mt-1">Active Companies</p>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-600">
                  {stats ? Math.round((stats.approvedCompanies / Math.max(stats.totalCompanies, 1)) * 100) : 0}%
                </p>
                <p className="text-sm text-green-800 mt-1">Approval Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;