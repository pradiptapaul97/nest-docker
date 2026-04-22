FROM node:24.15.0-alpine

# Set working directory
WORKDIR /app

# Copy package.json and yarn.lock
COPY package*.json ./
COPY yarn.lock ./

# Install dependencies (including dev dependencies needed for Nest CLI)
RUN yarn install --frozen-lockfile

# Copy the rest of the application code
COPY . .

# Expose application port
EXPOSE 3000

# Start the application in development mode with watch
CMD ["yarn", "start:dev"]
