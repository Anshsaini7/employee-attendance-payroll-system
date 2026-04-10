import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { DollarSign, Download, Printer, Filter, CreditCard, Send } from 'lucide-react';

const Payroll = () => {
    const [employees, setEmployees] = useState([]);
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [empRes, attRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/employees'),
                    axios.get('http://localhost:5000/api/attendance')
                ]);
                setEmployees(empRes.data);
                setAttendance(attRes.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching payroll data", error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const calculateSalary = (emp) => {
        const baseMonthly = parseInt(emp.salary || 0) / 12;
        const presentDays = attendance.filter(a => a.employeeId === emp.id && a.status === 'Present').length;
        const workingDays = 22; // Placeholder for month's working days
        const finalSalary = (baseMonthly / workingDays) * Math.min(presentDays || 20, workingDays);
        return finalSalary.toFixed(2);
    };

    return (
        <div className="animate-in" style={{ padding: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1 className="gradient-text" style={{ fontSize: '2.5rem' }}>Payroll Management</h1>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <button style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--glass)', border: '1px solid var(--glass-border)' }}>
                        <Download size={18} /> Export CSV
                    </button>
                    <button style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Send size={18} /> Process Payments
                    </button>
                </div>
            </div>

            <div className="glass-card" style={{ marginBottom: '30px', padding: '30px', display: 'flex', justifyContent: 'space-around', alignItems: 'center', textAlign: 'center' }}>
                <div>
                    <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '10px' }}>Upcoming Payout</h3>
                    <h2 style={{ fontSize: '2rem' }}>₹42,850.00</h2>
                </div>
                <div style={{ width: '1px', alignSelf: 'stretch', background: 'var(--glass-border)' }} />
                <div>
                    <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '10px' }}>Total Payout (YTD)</h3>
                    <h2 style={{ fontSize: '2rem', color: 'var(--success)' }}>₹2,105,400.00</h2>
                </div>
                <div style={{ width: '1px', alignSelf: 'stretch', background: 'var(--glass-border)' }} />
                <div>
                    <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '10px' }}>Pending Slips</h3>
                    <h2 style={{ fontSize: '2rem', color: 'var(--accent)' }}>5 Slips</h2>
                </div>
            </div>

            <div className="glass-card" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255, 255, 255, 0.03)', borderBottom: '1px solid var(--glass-border)' }}>
                            <th style={{ padding: '20px' }}>Employee</th>
                            <th style={{ padding: '20px' }}>Base Monthly</th>
                            <th style={{ padding: '20px' }}>Days Present</th>
                            <th style={{ padding: '20px' }}>Payable Salary</th>
                            <th style={{ padding: '20px' }}>Status</th>
                            <th style={{ padding: '20px' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map((emp) => (
                            <tr key={emp.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                <td style={{ padding: '20px' }}>
                                    <div style={{ fontWeight: '600' }}>{emp.name}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{emp.position}</div>
                                </td>
                                <td style={{ padding: '20px' }}>₹{(parseInt(emp.salary || 0) / 12).toFixed(2)}</td>
                                <td style={{ padding: '20px' }}>{attendance.filter(a => a.employeeId === emp.id && a.status === 'Present').length} / 22</td>
                                <td style={{ padding: '20px', fontWeight: 'bold', color: 'var(--primary)' }}>₹{calculateSalary(emp)}</td>
                                <td style={{ padding: '20px' }}>
                                    <span style={{ fontSize: '0.75rem', padding: '4px 10px', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent)', borderRadius: '20px', border: '1px solid var(--accent)' }}>
                                        Ready
                                    </span>
                                </td>
                                <td style={{ padding: '20px' }}>
                                    <div style={{ display: 'flex', gap: '15px' }}>
                                        <Printer size={18} cursor="pointer" color="var(--text-muted)" />
                                        <Download size={18} cursor="pointer" color="var(--success)" />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Payroll;
