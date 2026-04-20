FROM node:20-alpine

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install all dependencies (we need devDependencies for vite preview)
RUN npm install

# Copy the rest of the application source code
COPY . .

# Expose port 80
EXPOSE 80

# Use vite dev server since the production build is configured for Cloudflare Workers
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "80"]
