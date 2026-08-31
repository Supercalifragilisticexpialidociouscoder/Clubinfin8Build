'use client';
import { BarChart, Activity, Users, Award, Calendar as CalendarIcon, TrendingUp } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { analyticsData } from '@/data/analytics';
import styles from './page.module.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement);

const chartOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' as const } } };

export default function AnalyticsPage() {
  const lineData = { labels: analyticsData.monthlyRegistrations.labels, datasets: [{ label: 'Monthly Registrations', data: analyticsData.monthlyRegistrations.data, borderColor: '#2E86AB', backgroundColor: 'rgba(46, 134, 171, 0.1)', fill: true, tension: 0.4 }] };
  const barData = { labels: analyticsData.clubPerformance.labels, datasets: [{ label: 'Events Conducted', data: analyticsData.clubPerformance.events, backgroundColor: '#E8A838' }] };
  const doughnutData = { labels: analyticsData.departmentWise.labels, datasets: [{ data: analyticsData.departmentWise.data, backgroundColor: ['#2E86AB', '#E8A838', '#28A745', '#7C3AED', '#DC3545', '#17A2B8', '#6610F2'] }] };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}><div className={styles.container}><h1 className={styles.pageTitle}>Platform Analytics</h1><p className={styles.pageSubtitle}>Ecosystem metrics, growth, and performance insights.</p></div></div>
      <div className={styles.container}>
        <div className={styles.summaryGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: '#2E86AB15', color: '#2E86AB' }}><Users size={24} /></div>
            <div className={styles.statInfo}><span className={styles.statLabel}>Total Members</span><span className={styles.statValue}>{analyticsData.overview.totalMembers}</span><span className={styles.statTrend}><TrendingUp size={12} /> 12% vs last month</span></div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: '#E8A83815', color: '#E8A838' }}><CalendarIcon size={24} /></div>
            <div className={styles.statInfo}><span className={styles.statLabel}>Total Events</span><span className={styles.statValue}>{analyticsData.overview.totalEvents}</span><span className={styles.statTrend}><TrendingUp size={12} /> 8% vs last month</span></div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: '#28A74515', color: '#28A745' }}><Award size={24} /></div>
            <div className={styles.statInfo}><span className={styles.statLabel}>Certificates Issued</span><span className={styles.statValue}>{analyticsData.overview.totalCertificates}</span><span className={styles.statTrend}><TrendingUp size={12} /> 15% vs last month</span></div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: '#7C3AED15', color: '#7C3AED' }}><Activity size={24} /></div>
            <div className={styles.statInfo}><span className={styles.statLabel}>Avg. Attendance</span><span className={styles.statValue}>{analyticsData.overview.avgAttendance}%</span><span className={styles.statTrend}><TrendingUp size={12} /> 4% vs last month</span></div>
          </div>
        </div>

        <div className={styles.chartsGrid}>
          <div className={`${styles.chartCard} ${styles.chartFull}`}>
            <h3 className={styles.chartTitle}>Monthly Registrations</h3>
            <div className={styles.chartWrap}><Line data={lineData} options={chartOptions} /></div>
          </div>
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Events per Club</h3>
            <div className={styles.chartWrap}><Bar data={barData} options={chartOptions} /></div>
          </div>
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Department Distribution</h3>
            <div className={styles.chartWrap}><Doughnut data={doughnutData} options={chartOptions} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
