# Deployment Guide for Hostinger

Your InvoiceCraft app is a full-stack Node.js application. Follow these steps to host it on Hostinger.

## Prerequisites
- A Hostinger plan that supports **Node.js** (Business or Cloud plans, or any VPS).
- Node.js version 18+ installed on the server.

## 1. Exporting from AI Studio
- Click the gear icon (Settings) in the bottom-left of AI Studio.
- Choose **Export to ZIP**.

## 2. Server Setup (Via SSH)
Connect to your Hostinger server via SSH and run:

```bash
# 1. Install all dependencies
npm install

# 2. Build the frontend assets
npm run build
```

## 3. Hostinger Panel Configuration
When setting up the Node.js application in your Hostinger dashboard:
- **Entry File:** Set this to `server.ts`. (Note: Node 22+ supports this natively. If your version is older or the panel requires `.js`, rename `server.ts` to `server.js` in your file manager).
- **Run Script:** `start` (this will execute `node server.ts`).

## 4. Production Launch
If you are managing via SSH, use:

```bash
npm start
```

## 4. Troubleshooting
- **Port 3000:** The app is configured to run on port 3000. Hostinger's reverse proxy will handle mapping your domain (e.g., `www.yourdomain.com`) to this port.
- **Base URL:** Ensure your domain is correctly pointed to the Hostinger IP.
- **Static files:** The server is configured to serve the `dist/` folder automatically once `npm run build` is executed.
