import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-6 border border-gray-100">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">
          {job.title}
        </h3>
        <p className="text-blue-600 font-semibold text-lg mb-1">
          {job.company}
        </p>
      </div>
      
      <div className="mb-4 space-y-2">
        <div className="flex items-center text-gray-600">
          <svg 
            className="w-5 h-5 mr-2" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" 
            />
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" 
            />
          </svg>
          <span className="text-sm">{job.location}</span>
        </div>
        
        <div className="flex items-center">
          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-semibold">
            {job.category}
          </span>
        </div>
      </div>
      
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {job.description}
      </p>
      
      <Link 
        to={`/jobs/${job.id}`}
        className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
      >
        View Details
      </Link>
    </div>
  );
};

export default JobCard;
