const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const DEFAULT_MONGO_URI = 'mongodb://127.0.0.1:27017/express_crud';

/**
 * Loads key=value pairs from a local .env file without overriding existing
 * process.env values or requiring external packages.
 */
function loadEnvFile(envPath = path.join(process.cwd(), '.env')) {
    if (!fs.existsSync(envPath)) {
        return;
    }

    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || line.startsWith('#')) {
            continue;
        }

        const separatorIndex = line.indexOf('=');
        if (separatorIndex === -1) {
            continue;
        }

        const key = line.slice(0, separatorIndex).trim();
        let value = line.slice(separatorIndex + 1).trim();

        if (
            (value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))
        ) {
            value = value.slice(1, -1);
        }

        if (key && !process.env[key]) {
            process.env[key] = value;
        }
    }
}

/**
 * Connects to MongoDB using MONGO_URI from the environment or a local default.
 */
async function connectDB() {
    loadEnvFile();
    const uri = process.env.MONGO_URI?.trim() || DEFAULT_MONGO_URI;

    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
}

module.exports = { connectDB, loadEnvFile };
