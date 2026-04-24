-- Initialize database with charset
ALTER DATABASE CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;

-- Create application user
CREATE USER IF NOT EXISTS 'webstore'@'%' IDENTIFIED BY 'webstore123';
GRANT ALL PRIVILEGES ON tienda.* TO 'webstore'@'%';
FLUSH PRIVILEGES;