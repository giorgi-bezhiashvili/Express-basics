const express = require('express');
const cors = require('cors');
const { connectDB, loadEnvFile } = require('./config/db');
const User = require('./models/User');
const Project = require('./models/Project');
const Task = require('./models/Task');
const createCrudRouter = require('./routes/crudRouter');
const errorHandler = require('./middleware/errorHandler');

loadEnvFile();

const app = express();
const PORT = process.env.PORT || 3000;
const allowedOrigins = (
    process.env.FRONTEND_URL || 'http://localhost:5173,http://127.0.0.1:5173'
)
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.use('/users', createCrudRouter(User));
app.use(
    '/projects',
    createCrudRouter(Project, {
        populate: { path: 'owner', select: 'name email' },
    })
);
app.use(
    '/tasks',
    createCrudRouter(Task, {
        populate: [
            { path: 'project', select: 'name status' },
            { path: 'assignee', select: 'name email' },
        ],
    })
);

app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

app.use(errorHandler);

async function startServer() {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
}

if (require.main === module) {
    startServer();
}

module.exports = { app, startServer };
