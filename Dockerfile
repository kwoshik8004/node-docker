# Use the official node image from the Docker Hub
FROM node:18

# Set the working directory inside the container
WORKDIR /app

# Environment variables
ENV PORT=3000

# Copy the file 'package.json' into the '/app' directory
COPY package.json .

# Installing the dependencies inside the image (Build time command) 
RUN npm install

# Copy the rest of directory into the '/app' directory
COPY . .

# Expose port 3000 for the app
EXPOSE $PORT

# Run the application inside the container (Run time command)
CMD ["npm", "run", "dev"]

