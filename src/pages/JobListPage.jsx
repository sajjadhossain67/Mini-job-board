import { useState, useEffect } from 'react';
import JobCard from '../components/JobCard';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import { jobs as initialJobs } from '../data/jobs';

const JobListPage = () => {
  const [jobs, setJobs] = useState(initialJobs);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'All',
    location: 'All'
  });
  const [filteredJobs, setFilteredJobs] = useState(initialJobs);

  useEffect(() => {
    let result = jobs;

    // Apply search filter
    if (searchTerm) {
      result = result.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply category filter
    if (filters.category !== 'All') {
      result = result.filter(job => job.category === filters.category);
    }

    // Apply location filter
    if (filters.location !== 'All') {
      result = result.filter(job => job.location === filters.location);
    }

    setFilteredJobs(result);
  }, [searchTerm, filters, jobs]);

  const handleFilterChange = (filterType, value) => {
    if (filterType === 'reset') {
      setFilters({
        category: 'All',
        location: 'All'
      });
      setSearchTerm('');
    } else {
      setFilters(prev => ({
        ...prev,
        [filterType]: value
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Find Your Dream Job
          </h1>
          <p className="text-gray-600 text-lg">
            Browse through {jobs.length} available positions
          </p>
        </div>

        <SearchBar 
          searchTerm={searchTerm} 
          onSearchChange={setSearchTerm} 
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <FilterPanel 
              filters={filters} 
              onFilterChange={handleFilterChange} 
            />
          </div>

          <div className="lg:col-span-3">
            {filteredJobs.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <svg 
                  className="w-20 h-20 text-gray-400 mx-auto mb-4" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                  />
                </svg>
                <h3 className="text-xl font-bold text-gray-600 mb-2">
                  No Jobs Found
                </h3>
                <p className="text-gray-500">
                  Try adjusting your search or filters
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredJobs.map(job => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobListPage;
