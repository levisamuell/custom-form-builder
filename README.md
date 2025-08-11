Custom Form Builder (MERN) - Minimal Working Version

What's included:
- server/: Node.js + Express backend using MongoDB (Mongoose)
  - Stores forms and responses in MongoDB.
  - Images are stored as base64 strings in MongoDB (simpler for prototype).
- client/: React frontend (Create-React-App style) using Tailwind CDN for quick styling.
  - Form builder UI to add header image and questions (Categorize, Cloze, Comprehension).
  - Preview / Fill view to submit responses.

How to run locally
1. Install MongoDB and have a running MongoDB server or use Atlas.
2. From project root install server dependencies:
   cd server
   npm install

3. Create a .env file inside server/ with:
   MONGO_URI=<your_mongo_connection_string>
   PORT=5000

4. Start backend:
   npm run start

5. Open a new terminal to run the frontend:
   cd client
   npm install
   npm run start

6. The client runs on http://localhost:3000 and expects the server on http://localhost:5000

Notes:
- For simplicity this prototype stores images as base64 strings inside the DB.
- This is a minimal scaffold intended for the assignment. You can enhance UI, validation, auth, and image handling later.

Files included: server code, client React app, basic form builder and preview.
