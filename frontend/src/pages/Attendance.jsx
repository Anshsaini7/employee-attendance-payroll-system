import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar as CalendarIcon, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const Attendance = () => {
    const [employees, setEmployees] = useState([]);
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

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
                console.error("Error fetching attendance data", error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleMarkAttendance = async (employeeId, status) => {
        try {
            const clockIn = status === 'Present' ? new Date().toLocaleTimeString() : '-';
            const response = await axios.post('http://localhost:5000/api/attendance', {
                employeeId,
                date: selectedDate,
                status,
                clockIn,
                clockOut: '-'
            });
            setAttendance([...attendance, response.data]);
        } catch (error) {
            console.error("Error marking attendance", error);
        }
    };

    const getStatusForEmployee = (employeeId) => {
        const record = attendance.find(a => a.employeeId === employeeId && a.date === selectedDate);
        return record ? record.status : 'Pending';
    };

    return (
        <div className="animate-in" style={{ padding: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1 className="gradient-text" style={{ fontSize: '2.5rem' }}>Daily Attendance</h1>
                <div className="glass-card" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <CalendarIcon size={20} color="var(--primary)" />
                    <input 
                        type="date" 
                        value={selectedDate} 
                        onChange={(e) => setSelectedDate(e.target.value)}
                        style={{ background: 'transparent', border: 'none', color: 'white', outline: 'none', cursor: 'pointer' }}
                    />
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '25px' }}>
                {employees.map((emp) => {
                    const status = getStatusForEmployee(emp.id);
                    return (
                        <div key={emp.id} className="glass-card" style={{ padding: '25px', position: 'relative' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                                <div style={{ width: '50px', height: '50px', borderRadius: '15px', background: 'var(--glass)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold' }}>
                                    {emp.name?.charAt(0)}
                                </div>
                                <div>
                                    <h3 style={{ margin: 0 }}>{emp.name}</h3>
                                    <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem' }}>{emp.position}</p>
                                </div>
                            </div>

                            <div style={{ padding: '15px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.02)', margin: '15px 0', border: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Status:</span>
                                <span style={{ 
                                    fontWeight: '600',
                                    color: status === 'Present' ? 'var(--success)' : status === 'Absent' ? 'var(--error)' : 'var(--accent)'
                                }}>
                                    {status}
                                </span>
                            </div>

                            {status === 'Pending' ? (
                                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                                    <button 
                                        onClick={() => handleMarkAttendance(emp.id, 'Present')}
                                        style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', border: '1px solid var(--success)' }}
                                    >
                                        <CheckCircle size={16} /> Present
                                    </button>
                                    <button 
                                        onClick={() => handleMarkAttendance(emp.id, 'Absent')}
                                        style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', border: '1px solid var(--error)' }}
                                    >
                                        <XCircle size={16} /> Absent
                                    </button>
                                </div>
                            ) : (
                                <div style={{ textAlign: 'center', padding: '10px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                    <Clock size={14} style={{ marginRight: '5px' }} /> Record Locked for {selectedDate}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {employees.length === 0 && (
                <div className="glass-card" style={{ padding: '100px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    <AlertCircle size={40} style={{ marginBottom: '15px', opacity: 0.5 }} />
                    <p>No employees found. Add employees to start tracking attendance.</p>
                </div>
            )}
        </div>
    );
};

export default Attendance;
