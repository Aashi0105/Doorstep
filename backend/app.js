const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const morgan = require('morgan');
const helmet = require('helmet');
const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const AuthRouter = require('./routes/auth_router');
const ProfileRouter = require('./routes/profile_router');
const ServiceRouter = require('./routes/service_router');
const BookingRouter = require('./routes/booking_router');

require('colors');
dotenv.config();

const port = process.env.PORT || 4000;

// Swagger OpenAPI 3.0 Documentation Configuration
const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "DoorStep Home Services API",
            version: "1.0.0",
            description: "RESTful API documentation for DoorStep - an on-demand home services platform connecting customers with professional service providers.",
            contact: {
                name: "DoorStep Team"
            }
        },
        servers: [
            {
                url: process.env.BASE_URL || `http://localhost:${port}/api`,
                description: "API Server"
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                    description: "Enter your JWT token in the format: Bearer <token>"
                }
            }
        }
    },
    apis: [
        "./routes/*.js"
    ]
};

const specs = swaggerJsDoc(swaggerOptions);
const app = express();

// Global Middleware
app.use(express.json());
app.use(cors({
    origin: true,
    credentials: true
}));
app.use(helmet());
app.use(morgan('dev'));

// API Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Health Check Endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        service: 'DoorStep API',
        timestamp: new Date().toISOString(),
        database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
    });
});

// Database Connection
const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/doorstep";
mongoose
    .connect(mongoURI)
    .then((conn) => console.log(`MongoDB connected: ${conn.connection.host}:${conn.connection.port}/${conn.connection.name}`.bgGreen.black))
    .catch((err) => console.error(`MongoDB connection error: ${err.message}`.bgRed));

// Mount Application Routes
app.use('/api/auth', AuthRouter);
app.use('/api/profile', ProfileRouter);
app.use('/api/service', ServiceRouter);
app.use('/api/booking', BookingRouter);

module.exports = app;
