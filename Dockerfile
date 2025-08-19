# Use the official node image from the Docker Hub
FROM node:18

# Set the working directory inside the container
WORKDIR /app

# Copy the file 'package.json' into the '/app' directory
COPY package.json .

# Installing the dependencies inside the image (Build time command) 

ARG NODE_ENV 
RUN if [ "$NODE_ENV" = "development" ]; \
      then npm install; \
      else npm install --only=production; \
      fi

# Copy the rest of directory into the '/app' directory
COPY . .

# Expose port 3000 for the app
EXPOSE $PORT

# Run the application inside the container (Run time command)
CMD ["node", "index.js"]

