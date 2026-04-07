import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Target, Award } from 'lucide-react';
import './AnalyticsSection.css';

const COLORS = ['#6366f1', '#f59e0b', '#ef4444', '#10b981'];

const dummyApplicationData = [
  { name: 'Jan', apps: 12 },
  { name: 'Feb', apps: 25 },
  { name: 'Mar', apps: 42 },
  { name: 'Apr', apps: 68 },
  { name: 'May', apps: 91 },
  { name: 'Jun', apps: 114 },
];

const dummyStatusData = [
  { name: 'Applied', value: 65 },
  { name: 'Interview', value: 25 },
  { name: 'Rejected', value: 15 },
  { name: 'Selected', value: 9 },
];

const AnalyticsSection = () => {
  const [applicationData, setApplicationData] = useState(dummyApplicationData);
  const [statusData, setStatusData] = useState(dummyStatusData);
  const [stats, setStats] = useState({
    totalApplications: 114,
    interviewRate: 22,
    successRate: 8,
  });
  const [isRealData, setIsRealData] = useState(false);

  useEffect(() => {
    const savedInternships = localStorage.getItem('internships');
    const data = savedInternships ? JSON.parse(savedInternships) : [];

    if (data.length > 0) {
      setIsRealData(true);
      const totalCount = data.length;
      const appliedCount = data.filter(i => i.status === 'Applied').length;
      const interviewCount = data.filter(i => i.status === 'Interview').length;
      const rejectedCount = data.filter(i => i.status === 'Rejected').length;
      const selectedCount = data.filter(i => i.status === 'Selected').length;

      setStats({
        totalApplications: totalCount,
        interviewRate: totalCount > 0 ? Math.round((interviewCount / totalCount) * 100) : 0,
        successRate: totalCount > 0 ? Math.round((selectedCount / totalCount) * 100) : 0,
      });

      setStatusData([
        { name: 'Applied', value: appliedCount },
        { name: 'Interview', value: interviewCount },
        { name: 'Rejected', value: rejectedCount },
        { name: 'Selected', value: selectedCount },
      ]);

      setApplicationData(generateMonthlyData(data));
    }
  }, []);

  const generateMonthlyData = (data) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyCount = {};
    for (let i = 0; i <= currentMonth; i++) {
      monthlyCount[months[i]] = 0;
    }

    data.forEach(app => {
      const appDate = new Date(app.applicationDate);
      const appMonth = appDate.getMonth();
      const appYear = appDate.getFullYear();

      if (appYear === currentYear && appMonth <= currentMonth) {
        monthlyCount[months[appMonth]]++;
      }
    });

    let cumulative = 0;
    return Object.entries(monthlyCount).map(([month, count]) => {
      cumulative += count;
      return { name: month, apps: cumulative };
    });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="label">{`${label}`}</p>
          <p className="intro">{`${payload[0].value} Applications`}</p>
        </div>
      );
    }
    return null;
  };

  const CustomPieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="label">{`${payload[0].name}`}</p>
          <p className="intro">{`${payload[0].value} internships`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <section id="analytics" className="section analytics-section">
      <div className="container">
        <div className="analytics-header">
          <span className="badge">Insights</span>
          <h2 className="section-title">Powerful Analytics Dashboard</h2>
          <p className="section-subtitle">
            Gain deep insights into your application journey. Track your success rates and identify key areas to improve your interview conversion.
            {!isRealData && <span className="mock-data-notice"> (Showing sample data)</span>}
          </p>
        </div>

        <div className="analytics-grid">
          <div className="stat-cards">
            <div className="stat-card">
              <div className="stat-icon-wrapper bg-blue">
                <TrendingUp size={24} className="text-blue" />
              </div>
              <div className="stat-details">
                <h3>Total Applications</h3>
                <div className="stat-value">{stats.totalApplications}</div>
                <div className="stat-trend positive">Tracking your momentum</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper bg-purple">
                <Target size={24} className="text-purple" />
              </div>
              <div className="stat-details">
                <h3>Interview Rate</h3>
                <div className="stat-value">{stats.interviewRate}%</div>
                <div className="stat-trend positive">Conversion from applied</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-wrapper bg-green">
                <Award size={24} className="text-green" />
              </div>
              <div className="stat-details">
                <h3>Success Rate</h3>
                <div className="stat-value">{stats.successRate}%</div>
                <div className="stat-trend neutral">Total offers secured</div>
              </div>
            </div>
          </div>

          <div className="charts-container">
            <div className="card chart-card">
              <div className="card-header">
                <h3>Applications Over Time</h3>
                <div className="card-action">Cumulative</div>
              </div>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={320}>
                  <AreaChart data={applicationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="apps" stroke="#6366f1" strokeWidth={3} fill="url(#colorApps)" activeDot={{ r: 6, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card chart-card pie-card">
              <div className="card-header">
                <h3>Applications by Status</h3>
              </div>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      innerRadius={70}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="pie-cell" />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomPieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="legend">
                {statusData.map((entry, index) => (
                  <div key={entry.name} className="legend-item">
                    <span className="legend-color" style={{ backgroundColor: COLORS[index] }}></span>
                    <span className="legend-name">{entry.name}</span>
                    <span className="legend-val">{entry.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsSection;
