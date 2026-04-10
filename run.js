const { spawn } = require('child_process');
const path = require('path');

console.log("🚀 Starting Employee Management System...");
console.log("Using direct execution to bypass Windows folder name bugs...");

// 1. Start Backend API using direct Node execution (bypassing cmd.exe bugs with '&')
const backend = spawn('node', ['server.js'], { 
    cwd: path.join(__dirname, 'backend'), 
    stdio: 'inherit',
    shell: false 
});

// 2. Start Frontend UI using direct Vite script execution
const frontend = spawn('node', [path.join('node_modules', 'vite', 'bin', 'vite.js'), '--open'], { 
    cwd: path.join(__dirname, 'frontend'), 
    stdio: 'inherit',
    shell: false 
});

backend.on('error', (err) => console.error('Backend spawn error:', err));
frontend.on('error', (err) => console.error('Frontend spawn error:', err));

// Graceful shutdown
process.on('SIGINT', () => {
    backend.kill('SIGINT');
    frontend.kill('SIGINT');
    process.exit();
});
