import 'dotenv/config';
const {
    DB_DIALECT,
    DB_HOST,
    DB_USERNAME,
    DB_PASSWORD,
    DB_NAME,
    PGHOST,
    PGUSER,
    PGPASSWORD,
    PGDATABASE,
} = process.env;

export default {
    dialect: DB_DIALECT || 'postgres',
    host: DB_HOST || PGHOST || 'localhost',
    username: DB_USERNAME || PGUSER || 'postgres',
    password: DB_PASSWORD || PGPASSWORD || 'postgres',
    database: DB_NAME || PGDATABASE || 'usersdb',
    define: {
        timestamps: true,
        underscored: true,
        underscoredAll: true,
    },
}
