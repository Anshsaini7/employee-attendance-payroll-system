import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Search, Edit2, Trash2, UserPlus } from 'lucide-react';

const Employees = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    
    // New Employee Form State
    const [newEmp, setNewEmp] = useState({ name: '', position: '', salary: '', email: '', status: 'Active' });

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/employees');
            setEmployees(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching employees", error);
            setLoading(false);
        }
    };

    const handleAddEmployee = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/employees', newEmp);
            setShowModal(false);
            setNewEmp({ name: '', position: '', salary: '', email: '', status: 'Active' });
            fetchEmployees();
        } catch (error) {
            console.error("Error adding employee", error);
        }
    };

    const filteredEmployees = employees.filter(emp => 
        emp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.position?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="animate-in" style={{ padding: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1 className="gradient-text" style={{ fontSize: '2.5rem' }}>Employee Directory</h1>
                <button onClick={() => setShowModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <UserPlus size={20} /> Add Employee
                </button>
            </div>

            <div className="glass-card" style={{ marginBottom: '30px', padding: '15px 25px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                <Search size={20} color="var(--text-muted)" />
                <input 
                    type="text" 
                    placeholder="Search by name or position..." 
                    className="input-field" 
                    style={{ border: 'none', background: 'transparent' }}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="glass-card" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255, 255, 255, 0.03)', borderBottom: '1px solid var(--glass-border)' }}>
                            <th style={{ padding: '20px' }}>Employee</th>
                            <th style={{ padding: '20px' }}>Contact</th>
                            <th style={{ padding: '20px' }}>Salary</th>
                            <th style={{ padding: '20px' }}>Status</th>
                            <th style={{ padding: '20px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredEmployees.length > 0 ? filteredEmployees.map((emp) => (
                            <tr key={emp.id} style={{ borderBottom: '1px solid var(--glass-border)', transition: '0.2s' }}>
                                <td style={{ padding: '20px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                                            {emp.name?.charAt(0)}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: '600' }}>{emp.name}</div>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{emp.position}</div>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '20px', fontSize: '0.9rem' }}>{emp.email}</td>
                                <td style={{ padding: '20px', fontWeight: '500' }}>₹{emp.salary}</td>
                                <td style={{ padding: '20px' }}>
                                    <span style={{ 
                                        padding: '4px 12px', 
                                        borderRadius: '20px', 
                                        fontSize: '0.75rem', 
                                        background: emp.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                        color: emp.status === 'Active' ? 'var(--success)' : 'var(--error)',
                                        border: emp.status === 'Active' ? '1px solid var(--success)' : '1px solid var(--error)'
                                    }}>
                                        {emp.status}
                                    </span>
                                </td>
                                <td style={{ padding: '20px' }}>
                                    <div style={{ display: 'flex', gap: '15px' }}>
                                        <Edit2 size={18} cursor="pointer" color="var(--text-muted)" />
                                        <Trash2 size={18} cursor="pointer" color="var(--error)" />
                                    </div>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="5" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No employees found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 }}>
                    <div className="glass-card" style={{ padding: '40px', width: '500px', background: '#1a1a2e' }}>
                        <h2 className="gradient-text" style={{ marginBottom: '25px' }}>Add New Employee</h2>
                        <form onSubmit={handleAddEmployee} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <input className="input-field" placeholder="Full Name" value={newEmp.name} onChange={(e) => setNewEmp({...newEmp, name: e.target.value})} required />
                            <input className="input-field" placeholder="Position" value={newEmp.position} onChange={(e) => setNewEmp({...newEmp, position: e.target.value})} required />
                            <input className="input-field" placeholder="Email" type="email" value={newEmp.email} onChange={(e) => setNewEmp({...newEmp, email: e.target.value})} required />
                            <input className="input-field" placeholder="Base Salary (Annual)" value={newEmp.salary} onChange={(e) => setNewEmp({...newEmp, salary: e.target.value})} required />
                            
                            <div style={{ display: 'flex', gap: '15px', marginTop: '15px' }}>
                                <button type="submit" style={{ flex: 1 }}>Save</button>
                                <button onClick={() => setShowModal(false)} type="button" style={{ flex: 1, background: 'transparent', border: '1px solid var(--glass-border)' }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Employees;
