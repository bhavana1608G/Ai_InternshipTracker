import React, { useState, useEffect } from 'react';
import {
  Plus, Search, Filter, Edit, Trash2, Calendar, TrendingUp,
  CheckCircle, Clock, XCircle, AlertCircle, Bot, BarChart3,
  Bell, Target, Briefcase, Loader
} from 'lucide-react';
import './TrackInternshipDashboard.css';

const TrackInternshipDashboard = () => {
  const [internships, setInternships] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingInternship, setEditingInternship] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [analyticsKey, setAnalyticsKey] = useState(0); // For re-triggering animations
  const [formData, setFormData] = useState({
    companyName: '',
    role: '',
    status: 'Applied',
    applicationDate: '',
    source: 'LinkedIn',
    notes: '',
    reminderDate: ''
  });

  // Load internships from localStorage on component mount
  useEffect(() => {
    const savedInternships = localStorage.getItem('internships');
    if (savedInternships) {
      setInternships(JSON.parse(savedInternships));
    }
  }, []);

  // Save internships to localStorage whenever internships change
  useEffect(() => {
    localStorage.setItem('internships', JSON.stringify(internships));
  }, [internships]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500));

    if (editingInternship) {
      // Update existing internship
      setInternships(prev => prev.map(internship =>
        internship.id === editingInternship.id
          ? { ...internship, ...formData, updatedAt: new Date().toISOString() }
          : internship
      ));
      setSuccessMessage('Internship updated successfully!');
      setEditingInternship(null);
    } else {
      // Add new internship
      const newInternship = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setInternships(prev => [...prev, newInternship]);
      setSuccessMessage('Internship added successfully!');
    }

    // Reset form
    setFormData({
      companyName: '',
      role: '',
      status: 'Applied',
      applicationDate: '',
      source: 'LinkedIn',
      notes: '',
      reminderDate: ''
    });

    // Reset filters so the updated item is visible immediately
    setSearchTerm('');
    setStatusFilter('all');
    setSourceFilter('all');

    setShowAddForm(false);
    setIsSubmitting(false);
    setShowSuccessMessage(true);
    setAnalyticsKey(prev => prev + 1); // Trigger analytics animation

    // Hide success message after 3 seconds
    setTimeout(() => setShowSuccessMessage(false), 3000);
  };

  const handleEdit = (internship) => {
    setEditingInternship(internship);
    setFormData({
      companyName: internship.companyName,
      role: internship.role,
      status: internship.status,
      applicationDate: internship.applicationDate,
      source: internship.source,
      notes: internship.notes || '',
      reminderDate: internship.reminderDate || ''
    });
    setShowAddForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this internship application?')) {
      setInternships(prev => prev.filter(internship => internship.id !== id));
    }
  };

  const updateStatus = (id, newStatus) => {
    setInternships(prev => prev.map(internship =>
      internship.id === id
        ? { ...internship, status: newStatus, updatedAt: new Date().toISOString() }
        : internship
    ));
  };

  // Filter internships based on search and filters
  const filteredInternships = internships.filter(internship => {
    const matchesSearch = internship.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         internship.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || internship.status === statusFilter;
    const matchesSource = sourceFilter === 'all' || internship.source === sourceFilter;

    return matchesSearch && matchesStatus && matchesSource;
  });

  // Analytics calculations
  const totalCount = internships.length;
  const appliedCount = internships.filter(i => i.status === 'Applied').length;
  const interviewCount = internships.filter(i => i.status === 'Interview').length;
  const rejectedCount = internships.filter(i => i.status === 'Rejected').length;
  const selectedCount = internships.filter(i => i.status === 'Selected').length;

  const analytics = {
    total: totalCount,
    applied: appliedCount,
    interview: interviewCount,
    rejected: rejectedCount,
    selected: selectedCount,
    interviewRate: totalCount > 0 ? Math.round((interviewCount / totalCount) * 100) : 0,
    selectionRate: totalCount > 0 ? Math.round((selectedCount / totalCount) * 100) : 0
  };

  // Get upcoming reminders
  const upcomingReminders = internships
    .filter(internship => internship.reminderDate && new Date(internship.reminderDate) > new Date())
    .sort((a, b) => new Date(a.reminderDate) - new Date(b.reminderDate))
    .slice(0, 3);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Applied': return <Clock className="status-icon applied" />;
      case 'Interview': return <AlertCircle className="status-icon interview" />;
      case 'Rejected': return <XCircle className="status-icon rejected" />;
      case 'Selected': return <CheckCircle className="status-icon selected" />;
      default: return <Clock className="status-icon applied" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Applied': return 'applied';
      case 'Interview': return 'interview';
      case 'Rejected': return 'rejected';
      case 'Selected': return 'selected';
      default: return 'applied';
    }
  };

  return (
    <section id="track" className="section track-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h2 className="section-title">Track Internship Dashboard</h2>
          <p className="section-subtitle">
            Manage and track all your internship applications in one place with AI-powered insights
          </p>
        </div>

        {/* Success Message */}
        {showSuccessMessage && (
          <div className="success-message">
            <CheckCircle size={20} />
            {successMessage}
          </div>
        )}

        {/* Analytics Overview */}
        <div className="analytics-grid" key={analyticsKey}>
          <div className="analytics-card">
            <div className="analytics-icon">
              <Briefcase size={24} />
            </div>
            <div className="analytics-content">
              <h3>{analytics.total}</h3>
              <p>Total Applications</p>
            </div>
          </div>

          <div className="analytics-card">
            <div className="analytics-icon">
              <AlertCircle size={24} />
            </div>
            <div className="analytics-content">
              <h3>{analytics.interview}</h3>
              <p>Interviews</p>
            </div>
          </div>

          <div className="analytics-card">
            <div className="analytics-icon">
              <CheckCircle size={24} />
            </div>
            <div className="analytics-content">
              <h3>{analytics.selected}</h3>
              <p>Selections</p>
            </div>
          </div>

          <div className="analytics-card">
            <div className="analytics-icon">
              <TrendingUp size={24} />
            </div>
            <div className="analytics-content">
              <h3>{analytics.interviewRate}%</h3>
              <p>Interview Rate</p>
            </div>
          </div>
        </div>

        {/* AI Insights Panel */}
        <div className="ai-insights-panel">
          <div className="ai-header">
            <Bot size={20} />
            <h3>AI Insights</h3>
          </div>
          <div className="insights-list">
            <div className="insight-item">
              <Target size={16} />
              <span>You've applied to {analytics.total} companies this month</span>
            </div>
            <div className="insight-item">
              <TrendingUp size={16} />
              <span>Your interview rate is {analytics.interviewRate}% - keep up the great work!</span>
            </div>
            <div className="insight-item">
              <Bell size={16} />
              <span>Consider following up with companies you applied to 2+ weeks ago</span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="dashboard-controls">
          <div className="search-filter-section">
            <div className="search-bar">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search by company or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filters">
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">All Status</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Rejected">Rejected</option>
                <option value="Selected">Selected</option>
              </select>

              <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
                <option value="all">All Sources</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Internshala">Internshala</option>
                <option value="Referral">Referral</option>
                <option value="Company Website">Company Website</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <button
            className={`btn-primary add-btn ${showAddForm ? 'active' : ''}`}
            onClick={() => setShowAddForm(true)}
          >
            <Plus size={20} />
            Add Internship
          </button>
        </div>

        {/* Add/Edit Form Modal */}
        {showAddForm && (
          <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
            <div className="modal-container" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3>{editingInternship ? 'Edit Internship' : 'Add New Internship'}</h3>
                <button
                  className="modal-close"
                  onClick={() => setShowAddForm(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit} className="internship-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Company Name *</label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Role / Position *</label>
                    <input
                      type="text"
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Application Status *</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="Applied">Applied</option>
                      <option value="Interview">Interview</option>
                      <option value="Rejected">Rejected</option>
                      <option value="Selected">Selected</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Source *</label>
                    <select
                      name="source"
                      value={formData.source}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="LinkedIn">LinkedIn</option>
                      <option value="Internshala">Internshala</option>
                      <option value="Referral">Referral</option>
                      <option value="Company Website">Company Website</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Application Date *</label>
                    <input
                      type="date"
                      name="applicationDate"
                      value={formData.applicationDate}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Reminder Date</label>
                    <input
                      type="date"
                      name="reminderDate"
                      value={formData.reminderDate}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Notes</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows="3"
                    placeholder="Add any additional notes..."
                  />
                </div>

                <div className="form-actions">
                  <button type="button" className="btn-outline" onClick={() => setShowAddForm(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader size={16} className="loading-spinner" />
                        {editingInternship ? 'Updating...' : 'Saving...'}
                      </>
                    ) : (
                      editingInternship ? 'Update Internship' : 'Save Internship'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Reminders Section */}
        {upcomingReminders.length > 0 && (
          <div className="reminders-section">
            <h3>Upcoming Reminders</h3>
            <div className="reminders-list">
              {upcomingReminders.map(reminder => (
                <div key={reminder.id} className="reminder-item">
                  <Bell size={16} />
                  <div className="reminder-content">
                    <span className="reminder-title">
                      {reminder.companyName} - {reminder.role}
                    </span>
                    <span className="reminder-date">
                      {new Date(reminder.reminderDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Internships List */}
        <div className="internships-section">
          <h3>Your Applications ({filteredInternships.length})</h3>

          {filteredInternships.length === 0 ? (
            <div className="empty-state">
              <Briefcase size={48} />
              <h4>No internships found</h4>
              <p>
                {internships.length === 0
                  ? "Start tracking your internship applications by clicking 'Add Internship'"
                  : "Try adjusting your search or filters"
                }
              </p>
              {internships.length === 0 && (
                <button className="btn-primary" onClick={() => setShowAddForm(true)}>
                  <Plus size={20} />
                  Add Your First Internship
                </button>
              )}
            </div>
          ) : (
            <div className="internships-grid">
              {filteredInternships.map(internship => (
                <div key={internship.id} className="internship-card">
                  <div className="card-header">
                    <div className="company-info">
                      <h4>{internship.companyName}</h4>
                      <p>{internship.role}</p>
                    </div>
                    <div className={`status-badge ${getStatusColor(internship.status)}`}>
                      {getStatusIcon(internship.status)}
                      {internship.status}
                    </div>
                  </div>

                  <div className="card-details">
                    <div className="detail-item">
                      <Calendar size={14} />
                      Applied: {new Date(internship.applicationDate).toLocaleDateString()}
                    </div>
                    <div className="detail-item">
                      <Target size={14} />
                      Source: {internship.source}
                    </div>
                  </div>

                  {internship.notes && (
                    <div className="card-notes">
                      <p>{internship.notes}</p>
                    </div>
                  )}

                  <div className="card-actions">
                    <button
                      className="btn-icon edit-btn"
                      onClick={() => handleEdit(internship)}
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>

                    <select
                      className="status-select"
                      value={internship.status}
                      onChange={(e) => updateStatus(internship.id, e.target.value)}
                    >
                      <option value="Applied">Applied</option>
                      <option value="Interview">Interview</option>
                      <option value="Rejected">Rejected</option>
                      <option value="Selected">Selected</option>
                    </select>

                    <button
                      className="btn-icon delete-btn"
                      onClick={() => handleDelete(internship.id)}
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TrackInternshipDashboard;