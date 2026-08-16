# CourseHub — Full-Stack E-Learning Platform

CourseHub is a full-stack e-learning platform built to give learners a focused course-discovery and learning experience while giving administrators a separate portal for managing the course catalogue.

## What it does

- Learners can create an account, browse published courses, purchase a course, watch its video, view their library, and download a completion certificate.
- Administrators can register separately, sign in, create courses with a video upload, edit course details, publish or unpublish courses, and delete courses.
- Course videos are uploaded to Cloudinary; MongoDB stores only the secure video URL and course metadata.
- Certificates are generated dynamically as PDFs with PDFKit and are available only to learners who own the course.

## Architecture

```
Client-user (React + Vite) ─┐
                             ├─> Express REST API ─> MongoDB / Mongoose
Client-Admin (React + Vite) ─┘          ├─> Cloudinary video storage
                                        └─> PDFKit certificates
```

## Technology

**Frontend:** React, Vite, React Router, Recoil, Material UI, Axios, JavaScript.

**Backend:** Node.js, Express, REST APIs, JWT, Multer, Zod, bcryptjs.

**Services:** MongoDB Atlas with Mongoose, Cloudinary, and PDFKit.

## Security and reliability improvements

- Passwords are hashed with bcrypt. Existing plaintext credentials are transparently upgraded after their next successful login.
- JWT tokens include a role and all admin/user endpoints enforce the corresponding role.
- Users receive video URLs only after they own the course.
- Duplicate course purchases are rejected.
- API input, invalid object IDs, duplicate records, and unexpected failures return consistent errors.
- URLs, CORS origins, database settings, secrets, and ports are environment-driven for local and hosted environments.

## Local setup

1. Copy `server/.env.example` to `server/.env` and provide MongoDB, JWT, and Cloudinary credentials.
2. Copy each client `.env.example` file to `.env` and leave `VITE_API_URL=http://localhost:3000`.
3. In three terminals, install and start the applications:

```bash
cd server && npm install && npm run dev
cd Client-user && npm install && npm run dev
cd Client-Admin && npm install && npm run dev
```

## Deployment

1. Push this folder to GitHub.
2. Create a MongoDB Atlas database and configure its network access.
3. Deploy `server` to Render using the supplied `render.yaml`. Set `DB_CONNECT`, `SECRET`, all Cloudinary variables, and `CLIENT_ORIGINS` there.
4. Deploy `Client-user` and `Client-Admin` as separate Vercel projects. Use `npm run build`, publish `dist`, and set `VITE_API_URL` to the Render API URL in each project. Set `VITE_ADMIN_PORTAL_URL` in the learner project to the deployed Admin Portal URL.
5. Add the two Vercel URLs to the API's comma-separated `CLIENT_ORIGINS`, then redeploy the API.

Never commit `.env` files or credentials.
