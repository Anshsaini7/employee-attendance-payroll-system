import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Calendar, IndianRupee, TrendingUp, Clock, Activity } from 'lucide-react';

const DashboardCard = ({ title, value, icon: Icon, trend, color, delay }) => (
    <div className="glass-card animate-in" style={{ padding: '30px', flex: 1, minWidth: '240px', animationDelay: delay }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
            <div style={{ padding: '12px', background: `${color}15`, borderRadius: '15px', color: color }}>
                <Icon size={24} />
            </div>
            <span style={{ fontSize: '0.8rem', padding: '4px 10px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderRadius: '20px' }}>
                <TrendingUp size={12} /> {trend}
            </span>
        </div>
        <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '5px' }}>{title}</h3>
        <p style={{ fontSize: '2.5rem', fontWeight: '700', margin: 0 }}>{value}</p>
    </div>
);

const Dashboard = () => {
    const [stats, setStats] = useState({ employees: 0, attendance: 0, payroll: 0 });
    const [recentAttendance, setRecentAttendance] = useState([]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [empRes, attRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/employees'),
                    axios.get('http://localhost:5000/api/attendance')
                ]);
                const totalSalary = empRes.data.reduce((acc, current) => acc + parseInt(current.salary || 0), 0) / 12;
                const today = new Date().toISOString().split('T')[0];
                const presentToday = attRes.data.filter(a => a.date === today && a.status === 'Present').length;
                
                setStats({
                    employees: empRes.data.length,
                    attendance: presentToday,
                    payroll: totalSalary.toLocaleString()
                });
                setRecentAttendance(attRes.data.slice(-5).reverse());
            } catch (error) {
                console.error("Dashboard fetch error", error);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="animate-in" style={{ padding: '40px' }}>
            <div style={{ marginBottom: '40px' }}>
                <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '10px' }}>Dashboard Overview</h1>
                <p style={{ color: 'var(--text-muted)' }}>Real-time statistics for your Employee Attendance & Payroll System.</p>
            </div>

            <div style={{ display: 'flex', gap: '25px', flexWrap: 'wrap', marginBottom: '40px' }}>
                <DashboardCard title="Total Employees" value={stats.employees} icon={Users} trend="+12%" color="#8b5cf6" delay="0.1s" />
                <DashboardCard title="Present Today" value={stats.attendance} icon={Calendar} trend="+5%" color="#10b981" delay="0.2s" />
                <DashboardCard title="Monthly Payroll Est." value={`₹${stats.payroll}`} icon={IndianRupee} trend="+2%" color="#3b82f6" delay="0.3s" />
                <DashboardCard title="Avg. Attendance" value="94%" icon={Activity} trend="+1%" color="#ec4899" delay="0.4s" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
                <div className="glass-card" style={{ padding: '30px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                        <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Clock size={20} color="var(--primary)" /> Recent Activity
                        </h2>
                        <button style={{ background: 'transparent', padding: '5px 12px', fontSize: '0.8rem', border: '1px solid var(--glass-border)' }}>View All</button>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {recentAttendance.length > 0 ? recentAttendance.map((rec, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '15px', paddingBottom: '15px', borderBottom: i !== recentAttendance.length - 1 ? '1px solid var(--glass-border)' : 'none' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: rec.status === 'Present' ? 'var(--success)' : 'var(--error)' }} />
                                <div style={{ flex: 1 }}>
                                    <p style={{ margin: 0, fontWeight: '500' }}>Attendance Marked</p>
                                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status: {rec.status} | Date: {rec.date}</p>
                                </div>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{rec.clockIn}</p>
                            </div>
                        )) : (
                            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '50px 0' }}>No recent activity to show.</p>
                        )}
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.1), transparent)' }}>
                    <div style={{ textAlign: 'center' }}>
                        <TrendingUp size={60} color="var(--primary)" style={{ marginBottom: '20px', opacity: 0.5 }} />
                        <h2 style={{ marginBottom: '10px' }}>Performance Outlook</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Employee performance and attendance are up by 15% this quarter. Great work!</p>
                        <button 
                            style={{ marginTop: '20px' }} 
                            onClick={() => window.open('http://localhost:5000/api/report/performance', '_blank')}
                        >
                            Download Report
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
