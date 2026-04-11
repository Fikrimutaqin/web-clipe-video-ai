FROM node:20-slim

WORKDIR /app

# Install system dependencies (for potential node-gyp builds)
RUN apt-get update && apt-get install -y \
    python3 \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies using legacy-peer-deps to avoid lucide-react conflicts
RUN npm install --legacy-peer-deps

# Copy application code
COPY . .

# Expose port
EXPOSE 3000

# Start command (Dev mode)
CMD ["npm", "run", "dev"]
