import React, { useState, useEffect } from 'react';
import { Search, MapPin, Briefcase, DollarSign, ExternalLink, BookmarkPlus, Loader, AlertCircle } from 'lucide-react';
import { adzunaApi } from '../services/adzunaApi';
import './ExploreSection.css';

const ExploreSection = () => {
  const [searchTerm, setSearchTerm] = useState('internship');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [applyingToJob, setApplyingToJob] = useState(null);
  const [savedJobs, setSavedJobs] = useState(new Set());

  // Load initial jobs on component mount
  useEffect(() => {
    loadJobs('internship', '', 1);
  }, []);

  const loadJobs = async (query = 'internship', page = 1) => {
    setLoading(true);
    setError(null);

    try {
      const jobData = await adzunaApi.searchInternships(query, '', page);
      setJobs(jobData);
      setCurrentPage(page);
    } catch (err) {
      setError('Failed to load internships. Please try again.');
      console.error('Error loading jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchTerm.trim() || 'internship';
    loadJobs(query, 1);
  };

  const handleSaveJob = (jobId) => {
    setSavedJobs((prev) => {
      const newSaved = new Set(prev);
      if (newSaved.has(jobId)) {
        newSaved.delete(jobId);
      } else {
        newSaved.add(jobId);
      }
      return newSaved;
    });
  };

  const handleApplyClick = async (jobUrl, jobId) => {
    // Track the click (you can integrate with analytics here)
    console.log('Job application clicked:', jobUrl);

    // Validate URL
    if (!jobUrl || jobUrl === '#') {
      alert('Sorry, this job application link is not available at the moment.');
      return;
    }

    // Show loading state
    setApplyingToJob(jobId);

    try {
      // Open in new tab with security parameters
      const newWindow = window.open(jobUrl, '_blank', 'noopener,noreferrer');

      // Check if popup was blocked
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        // Fallback: try to open without window features
        window.open(jobUrl, '_blank');
      }
    } catch (error) {
      console.error('Error opening job link:', error);
      // Fallback: redirect in same window
      window.location.href = jobUrl;
    } finally {
      // Reset loading state after a short delay
      setTimeout(() => setApplyingToJob(null), 1000);
    }
  };

  return (
    <section id="explore" className="section explore-section">
      <div className="container">
        <h2 className="section-title">Explore Internships</h2>
        <p className="section-subtitle">
          Powered by the <strong>Adzuna API</strong> and <strong>Jobsworth</strong> salary estimates, Search live listings and directly save them to your dashboard.
        </p>

        <div className="explore-container">
          <form className="search-bar" onSubmit={handleSearch}>
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search by keywords, job title, or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="btn-primary search-btn" disabled={loading}>
              {loading ? <Loader size={16} className="loading-spinner" /> : 'Search Jobs'}
            </button>
          </form>

          {error && (
            <div className="error-message">
              <AlertCircle size={20} />
              {error}
              <button onClick={() => loadJobs(searchTerm, currentPage)} className="retry-btn">
                Retry
              </button>
            </div>
          )}

          <div className="jobs-grid">
            {loading && jobs.length === 0 ? (
              <div className="loading-state">
                <Loader size={40} className="loading-spinner" />
                <p>Loading internships...</p>
              </div>
            ) : jobs.length === 0 ? (
              <div className="empty-state">
                <Briefcase size={48} />
                <h3>No internships found</h3>
                <p>Try adjusting your search criteria</p>
              </div>
            ) : (
              jobs.map((job) => (
                <div key={job.id} className="job-card">
                  <div className="job-header">
                    <div>
                      <h3 className="job-title">{job.title}</h3>
                      <p className="job-company">{job.company}</p>
                    </div>
                    <button
                      className={`save-btn ${savedJobs.has(job.id) ? 'saved' : ''}`}
                      onClick={() => handleSaveJob(job.id)}
                      title={savedJobs.has(job.id) ? 'Remove from saved' : 'Save to dashboard'}
                    >
                      <BookmarkPlus size={24} />
                    </button>
                  </div>

                  <div className="job-details">
                    <div className="detail-item">
                      <MapPin size={16} /> {job.location}
                    </div>
                    <div className="detail-item">
                      <DollarSign size={16} /> {job.salary}
                    </div>
                    <div className="detail-item">
                      <Briefcase size={16} /> {job.category}
                    </div>
                  </div>

                  <div className="job-description">
                    <p>{job.description.length > 150
                      ? `${job.description.substring(0, 150)}...`
                      : job.description}
                    </p>
                  </div>

                  <div className="job-tags">
                    {(job.tags || []).map(tag => (
                      <span key={tag} className="job-tag">{tag}</span>
                    ))}
                  </div>

                  <button
                    className="btn-outline apply-btn"
                    onClick={() => handleApplyClick(job.url, job.id)}
                    disabled={applyingToJob === job.id}
                    style={{ width: '100%' }}
                  >
                    {applyingToJob === job.id ? (
                      <>
                        <Loader size={16} className="loading-spinner" />
                        Opening...
                      </>
                    ) : (
                      <>
                        Apply Now <ExternalLink size={16} />
                      </>
                    )}
                  </button>
                </div>
              ))
            )}
          </div>

          {jobs.length > 0 && !loading && (
            <div className="pagination">
              <button
                className="btn-outline"
                onClick={() => loadJobs(searchTerm, currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              <span className="page-info">Page {currentPage}</span>
              <button
                className="btn-outline"
                onClick={() => loadJobs(searchTerm, currentPage + 1)}
                disabled={jobs.length < 20}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;
