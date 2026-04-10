import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Users, Calendar, IndianRupee, LayoutDashboard, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    return (
        <nav className="glass-card" style={{ margin: '20px', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: '20px', zIndex: 1000 }}>
            <h2 className="gradient-text" style={{ fontSize: '1.5rem', margin: 0 }}>EMS</h2>
            
            <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                <NavLink to="/" className={({ isActive }) => isActive ? "gradient-text" : ""} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <LayoutDashboard size={20} /> Dashboard
                </NavLink>
                <NavLink to="/employees" className={({ isActive }) => isActive ? "gradient-text" : ""} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Users size={20} /> Employees
                </NavLink>
                <NavLink to="/attendance" className={({ isActive }) => isActive ? "gradient-text" : ""} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Calendar size={20} /> Attendance
                </NavLink>
                <NavLink to="/payroll" className={({ isActive }) => isActive ? "gradient-text" : ""} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <IndianRupee size={20} /> Payroll
                </NavLink>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Welcome, {user.name}</span>
                <button onClick={handleLogout} className="glass-card" style={{ padding: '8px 12px', background: 'var(--error)', display: 'flex', alignItems: 'center', gap: '5px', border: 'none', color: 'white' }}>
                    <LogOut size={16} /> Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
