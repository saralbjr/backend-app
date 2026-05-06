# base image — official Node 20 on lightweight Alpine Linux
FROM node:20-alpine

# set working directory inside container
# all commands below run from here
WORKDIR /app

# copy package files first (before source code)
# Docker caches layers — if package.json didn't change,
# it won't re-run npm install on every build. Saves time.
COPY package*.json ./
COPY prisma ./prisma/
COPY prisma.config.ts ./

# install all dependencies
RUN npm install

# generate Prisma client inside container
RUN npx prisma generate

# copy rest of source code
COPY . .

# compile TypeScript → JavaScript
RUN npm run build

# expose port so Docker knows your app uses it
EXPOSE 3000

# command to run when container starts
CMD ["npm", "start"]