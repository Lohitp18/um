import React from 'react';
import { Building2, MapPin } from 'lucide-react';

interface Company {
  _id: string;
  companyName: string;
  sector: string;
  logoUrl?: string;
  address: string;
  vacancies: Array<{
    designation: string;
    jobLocation: string;
    ctcFrom: number;
    ctcTo: number;
  }>;
}

interface CompanyCardProps {
  company: Company;
  onClick?: () => void;
}

const CompanyCard: React.FC<CompanyCardProps> = ({ company, onClick }) => {
  return (
    <div 
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          {company.logoUrl ? (
            <img 
              src={company.logoUrl} 
              alt={`${company.companyName} logo`}
              className="h-16 w-16 object-contain rounded-lg border border-gray-200"
            />
          ) : (
            <div className="h-16 w-16 bg-gray-100 rounded-lg flex items-center justify-center">
              <Building2 className="h-8 w-8 text-gray-400" />
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {company.companyName}
          </h3>
          <p className="text-sm text-gray-600 mb-2">{company.sector}</p>
          
          <div className="flex items-center space-x-1 text-sm text-gray-500 mb-3">
            <MapPin className="h-4 w-4" />
            <span className="truncate">{company.address}</span>
          </div>
          
          {company.vacancies && company.vacancies.length > 0 && (
            <div className="space-y-1">
              <div className="text-sm text-gray-600">
                <strong>Positions:</strong> {company.vacancies.length}
              </div>
              <div className="text-sm text-gray-600">
                <strong>Salary Range:</strong> ₹{Math.min(...company.vacancies.map(v => v.ctcFrom))}L - 
                ₹{Math.max(...company.vacancies.map(v => v.ctcTo))}L
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyCard;