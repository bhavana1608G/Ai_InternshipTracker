const ADZUNA_API_ID = import.meta.env.VITE_ADZUNA_API_ID || 'demo';
const ADZUNA_API_KEY = import.meta.env.VITE_ADZUNA_API_KEY || 'demo';

const ADZUNA_BASE_URL = 'https://api.adzuna.com/v1/api/jobs';

export const adzunaApi = {
  // Search for internships
  async searchInternships(query = '', location = '', page = 1) {
    try {
      const params = new URLSearchParams({
        app_id: ADZUNA_API_ID,
        app_key: ADZUNA_API_KEY,
        results_per_page: '20',
        what: query || 'internship',
        where: location || 'us',
        'content-type': 'application/json',
        page: page.toString()
      });

      const response = await fetch(`${ADZUNA_BASE_URL}/us/search/${page}?${params}`);

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      return this.transformAdzunaData(data.results || []);
    } catch (error) {
      console.error('Adzuna API Error:', error);
      // Return mock data if API fails
      return this.getMockData();
    }
  },

  // Transform Adzuna API response to our format
  transformAdzunaData(jobs) {
    return jobs.map((job, index) => ({
      id: job.id || `job-${index}`,
      title: job.title || 'Untitled Position',
      company: job.company?.display_name || 'Company Not Specified',
      location: job.location?.display_name || 'Location Not Specified',
      salary: this.formatSalary(job.salary_min, job.salary_max),
      description: job.description || '',
      tags: this.extractTags(job),
      url: job.redirect_url || '#',
      created: job.created || new Date().toISOString(),
      category: job.category?.label || 'Internship'
    }));
  },

  // Format salary information
  formatSalary(min, max) {
    if (!min && !max) return 'Salary not specified';

    if (min && max) {
      return `$${min} - $${max}`;
    } else if (min) {
      return `From $${min}`;
    } else if (max) {
      return `Up to $${max}`;
    }

    return 'Salary not specified';
  },

  // Extract relevant tags from job data
  extractTags(job) {
    const tags = [];

    // Add category tags
    if (job.category?.label) {
      tags.push(job.category.label);
    }

    // Add contract type
    if (job.contract_type) {
      tags.push(job.contract_type);
    }

    // Add company type if available
    if (job.company?.size) {
      tags.push(job.company.size);
    }

    // Extract skills from title/description (simple keyword matching)
    const skills = ['React', 'JavaScript', 'Python', 'Java', 'CSS', 'HTML', 'Node.js', 'SQL', 'AWS', 'Docker'];
    const titleAndDesc = `${job.title} ${job.description}`.toLowerCase();

    skills.forEach(skill => {
      if (titleAndDesc.includes(skill.toLowerCase())) {
        tags.push(skill);
      }
    });

    return tags.slice(0, 4); // Limit to 4 tags
  },

  // Mock data for fallback
  getMockData() {
    return [
      {
        id: 'mock-1',
        title: 'Frontend Developer Intern',
        company: 'TechCorp Solutions',
        location: 'San Francisco, CA',
        salary: '$40 - $55 / hr',
        description: 'Join our innovative team as a Frontend Developer Intern working with React, Vue, and modern web technologies. You\'ll work on real projects, collaborate with experienced developers, and gain hands-on experience with current web development practices. Perfect for students looking to build their portfolio.',
        tags: ['React', 'JavaScript', 'CSS', 'WebDevelopment'],
        url: 'https://www.linkedin.com/jobs/search/?keywords=frontend%20developer%20intern',
        created: new Date().toISOString(),
        category: 'Technology'
      },
      {
        id: 'mock-2',
        title: 'Data Science Intern',
        company: 'Innovate AI',
        location: 'Remote',
        salary: '$45 - $60 / hr',
        description: 'Exciting opportunity for a Data Science Intern to work on machine learning projects. You\'ll analyze large datasets, build predictive models, and contribute to AI-driven solutions. Experience with Python, pandas, and scikit-learn is preferred.',
        tags: ['Python', 'Machine Learning', 'DataAnalysis'],
        url: 'https://www.linkedin.com/jobs/search/?keywords=data%20science%20intern',
        created: new Date().toISOString(),
        category: 'Data Science'
      },
      {
        id: 'mock-3',
        title: 'Product Design Intern',
        company: 'Creative Studios',
        location: 'New York, NY',
        salary: '$35 - $50 / hr',
        description: 'Creative Product Design Intern position working with Figma and user experience design. You\'ll participate in user research, create wireframes and prototypes, and contribute to our design system. Great opportunity to learn UX/UI best practices.',
        tags: ['Figma', 'UI/UX', 'Design'],
        url: 'https://www.linkedin.com/jobs/search/?keywords=product%20design%20intern',
        created: new Date().toISOString(),
        category: 'Design'
      },
      {
        id: 'mock-4',
        title: 'Backend Engineer Intern',
        company: 'CloudScale Tech',
        location: 'Boston, MA',
        salary: '$50 - $65 / hr',
        description: 'Backend Engineer Intern to develop scalable server-side applications using Node.js and microservices architecture. You\'ll work with APIs, databases, and cloud services like AWS. Strong problem-solving skills and knowledge of databases are essential.',
        tags: ['Node.js', 'APIs', 'AWS', 'Backend'],
        url: 'https://www.linkedin.com/jobs/search/?keywords=backend%20engineer%20intern',
        created: new Date().toISOString(),
        category: 'Technology'
      },
      {
        id: 'mock-5',
        title: 'Marketing Analyst Intern',
        company: 'Digital Growth Co',
        location: 'Chicago, IL',
        salary: '$30 - $40 / hr',
        description: 'Marketing Analyst Intern to support our digital marketing campaigns. You\'ll analyze performance metrics, create reports, and assist in developing marketing strategies using data-driven insights and marketing automation tools.',
        tags: ['Marketing', 'Analytics', 'Data'],
        url: 'https://www.linkedin.com/jobs/search/?keywords=marketing%20analyst%20intern',
        created: new Date().toISOString(),
        category: 'Marketing'
      },
      {
        id: 'mock-6',
        title: 'Mobile App Developer Intern',
        company: 'AppPro Studios',
        location: 'Seattle, WA',
        salary: '$42 - $58 / hr',
        description: 'Mobile App Developer Intern to build iOS and Android applications using React Native. You\'ll participate in full app development lifecycle, from design to deployment. Experience with mobile development frameworks is a plus.',
        tags: ['React Native', 'Mobile', 'iOS', 'Android'],
        url: 'https://www.linkedin.com/jobs/search/?keywords=mobile%20app%20developer%20intern',
        created: new Date().toISOString(),
        category: 'Technology'
      }
    ];
  }
};