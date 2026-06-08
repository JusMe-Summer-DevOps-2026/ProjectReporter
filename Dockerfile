FROM node:22-alpine as builder

# Build stage for production
WORKDIR /app

# Install dependencies
COPY package.json ./
COPY package-lock.json ./

# Install only production dependencies
RUN npm install --only=production

# Copy the rest of the application code
COPY . .

# Build the application
RUN npm run build




# Final stage for production
FROM node:22-alpine as production

# Install only production dependencies
WORKDIR /app

# Install dependencies
COPY --from=builder /app/dist ./dist


CMD ["npm", "run", "start:prod"]