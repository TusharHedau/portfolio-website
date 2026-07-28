# Deployment Guide

## Overview

This guide covers deploying the portfolio to production using Vercel (frontend) and Render (backend).

## Prerequisites

- GitHub repository with the project
- Vercel account
- Render account
- Production MySQL database (Render or external)
- SMTP credentials (optional)

## Frontend Deployment (Vercel)

1. **Import Project**
   - Go to [Vercel Dashboard](https://vercel.com/new)
   - Import your GitHub repository
   - Select the `frontend` folder as the root directory

2. **Environment Variables**
   In Vercel project settings, add:
   ```
   VITE_API_BASE_URL=https://your-backend.onrender.com/api
   VITE_SITE_URL=https://your-domain.vercel.app
   ```

3. **Deploy**
   - Click "Deploy"
   - Vercel builds and deploys automatically
   - Note the production URL (e.g., `https://tusharhedau.vercel.app`)

4. **Custom Domain** (optional)
   - Add custom domain in Vercel settings
   - Update DNS records as instructed

## Backend Deployment (Render)

1. **Create Web Service**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the `backend` folder
   - Runtime: Docker
   - Build Command: (auto-detected from Dockerfile)
   - Start Command: (auto-detected from Dockerfile)

2. **Environment Variables**
   In Render service settings, add:
   ```
   SPRING_PROFILES_ACTIVE=prod
   SERVER_PORT=8080
   DB_URL=jdbc:mysql://your-mysql-host:3306/portfolio_db
   DB_USERNAME=portfolio
   DB_PASSWORD=your-secure-password
   FRONTEND_URL=https://your-domain.vercel.app
   MAIL_HOST=smtp.gmail.com
   MAIL_PORT=587
   MAIL_USERNAME=your-email@gmail.com
   MAIL_PASSWORD=your-app-password
   GITHUB_TOKEN=ghp_xxxxxxxxxxxx
   GITHUB_USERNAME=TusharHedau
   ```

3. **Database**
   - Create a MySQL database on Render or use external provider
   - Note the connection string
   - Ensure the database is accessible from Render

4. **Deploy**
   - Click "Create Web Service"
   - Render builds and deploys automatically
   - Note the production URL (e.g., `https://portfolio-backend.onrender.com`)

## Connecting Frontend and Backend

1. Update frontend `VITE_API_BASE_URL` to point to backend URL
2. Update backend `FRONTEND_URL` to point to frontend URL
3. Redeploy both services

## Verification

After deployment, verify:

- [ ] Frontend loads at production URL
- [ ] Backend health check returns 200: `GET https://your-backend.onrender.com/api/health`
- [ ] GitHub data loads in portfolio
- [ ] Contact form submits successfully
- [ ] HTTPS is active on both services
- [ ] No mixed content warnings

## HTTPS

Both Vercel and Render provide automatic HTTPS. No additional configuration required.

## Environment Variable Security

- Never commit `.env` files
- Use platform environment variable settings
- Rotate `GITHUB_TOKEN` periodically
- Use app-specific password for SMTP (not account password)

## Known Limitations

- Render free tier may spin down after inactivity; first request may be slow
- GitHub API rate limits apply; use `GITHUB_TOKEN` to increase limits
- SMTP is optional; contact form persists messages without email
