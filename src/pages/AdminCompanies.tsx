import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, X, Eye, Building2, Mail, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';
import axios from 'axios';

interface Company {
  _id: string;
  companyName: string;
  email: string;
  jobRole?: string;
  vacancies?: number;
  eligibility?: string;
  salary?: string;
  description?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

const AdminCompanies: React.FC = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const { token } = useAuth();

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await axios.get('/api/admin/companies', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCompanies(response.data);
    } catch (error) {
      console.error('Error fetching companies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (companyId: string) => {
    try {
      await axios.put(`/api/admin/companies/${companyId}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setCompanies(companies.map(company =>
        company._id === companyId ? { ...company, status: 'approved' as const } : company
      ));
      
      alert('Company approved successfully!');
    } catch (error) {
      alert('Failed to approve company');
    }
  };

  const handleReject = async (companyId: string) => {
    try {
      await axios.put(`/api/admin/companies/${companyId}/reject`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setCompanies(companies.map(company =>
        company._id === companyId ? { ...company, status: 'rejected' as const } : company
      ));
      
      alert('Company rejected successfully!');
    } catch (error) {
      alert('Failed to reject company');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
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
          <div className="flex items-center mb-8">
            <Link
              to="/admin-dashboard"
              className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
            >
              <ArrowLeft className="h-5 w-5 mr-1" />
              Back to Dashboard
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Manage Companies</h1>
              <p className="text-lg text-gray-600">Review and manage company applications</p>
            </div>
          </div>

          {/* Stats Summary */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-4 rounded-lg shadow-sm text-center">
              <p className="text-2xl font-bold text-gray-900">{companies.length}</p>
              <p className="text-sm text-gray-600">Total Companies</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg shadow-sm text-center">
              <p className="text-2xl font-bold text-yellow-600">
                {companies.filter(c => c.status === 'pending').length}
              </p>
              <p className="text-sm text-yellow-800">Pending Review</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg shadow-sm text-center">
              <p className="text-2xl font-bold text-green-600">
                {companies.filter(c => c.status === 'approved').length}
              </p>
              <p className="text-sm text-green-800">Approved</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg shadow-sm text-center">
              <p className="text-2xl font-bold text-red-600">
                {companies.filter(c => c.status === 'rejected').length}
              </p>
              <p className="text-sm text-red-800">Rejected</p>
            </div>
          </div>

          {/* Companies Table */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Company Applications</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Company
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Job Details
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Registered
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {companies.map((company) => (
                    <tr key={company._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Building2 className="h-8 w-8 text-indigo-600 bg-indigo-100 p-2 rounded-lg mr-3" />
                          <div>
                            <div className="text-sm font-medium text-gray-900">{company.companyName}</div>
                            <div className="text-sm text-gray-500 flex items-center">
                              <Mail className="h-3 w-3 mr-1" />
                              {company.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {company.jobRole ? (
                          <div>
                            <div className="text-sm font-medium text-gray-900">{company.jobRole}</div>
                            <div className="text-sm text-gray-500">
                              {company.vacancies} positions • {company.salary}
                            </div>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-400 italic">Requirements not submitted</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge status={company.status} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(company.createdAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setSelectedCompany(company)}
                            className="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-50 rounded"
                            title="View Details"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          
                          {company.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleApprove(company._id)}
                                className="text-green-600 hover:text-green-900 p-1 hover:bg-green-50 rounded"
                                title="Approve"
                              >
                                <Check className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleReject(company._id)}
                                className="text-red-600 hover:text-red-900 p-1 hover:bg-red-50 rounded"
                                title="Reject"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {companies.length === 0 && (
            <div className="text-center py-12">
              <Building2 className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No companies</h3>
              <p className="mt-1 text-sm text-gray-500">No companies have registered yet.</p>
            </div>
          )}
        </div>
      </div>

      {/* Company Details Modal */}
      {selectedCompany && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{selectedCompany.companyName}</h2>
                <button
                  onClick={() => setSelectedCompany(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Status:</span>
                  <StatusBadge status={selectedCompany.status} />
                </div>

                <div>
                  <span className="font-medium">Email:</span>
                  <span className="ml-2">{selectedCompany.email}</span>
                </div>

                <div>
                  <span className="font-medium">Registered:</span>
                  <span className="ml-2">{new Date(selectedCompany.createdAt).toLocaleString()}</span>
                </div>

                {selectedCompany.jobRole && (
                  <>
                    <hr />
                    <h3 className="text-lg font-semibold">Job Requirements</h3>
                    
                    <div>
                      <span className="font-medium">Job Role:</span>
                      <span className="ml-2">{selectedCompany.jobRole}</span>
                    </div>

                    <div>
                      <span className="font-medium">Vacancies:</span>
                      <span className="ml-2">{selectedCompany.vacancies}</span>
                    </div>

                    <div>
                      <span className="font-medium">Salary:</span>
                      <span className="ml-2">{selectedCompany.salary}</span>
                    </div>

                    <div>
                      <span className="font-medium">Eligibility:</span>
                      <span className="ml-2">{selectedCompany.eligibility}</span>
                    </div>

                    <div>
                      <span className="font-medium">Description:</span>
                      <p className="mt-2 text-gray-600">{selectedCompany.description}</p>
                    </div>
                  </>
                )}

                {selectedCompany.status === 'pending' && (
                  <div className="flex space-x-4 pt-6 border-t">
                    <button
                      onClick={() => {
                        handleApprove(selectedCompany._id);
                        setSelectedCompany(null);
                      }}
                      className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center justify-center"
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        handleReject(selectedCompany._id);
                        setSelectedCompany(null);
                      }}
                      className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center justify-center"
                    >
                      <X className="h-4 w-4 mr-2" />
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCompanies;