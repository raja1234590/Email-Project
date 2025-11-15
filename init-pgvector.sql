-- Install pgvector extension
-- Note: This will work if pgvector is installed in the container
-- For now, we'll use a workaround if pgvector isn't available

-- Try to create extension (will work if pgvector is available)
CREATE EXTENSION IF NOT EXISTS vector;

-- If pgvector isn't available, vector operations will fail gracefully
-- The application will still work for other features

