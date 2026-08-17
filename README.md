# Homistay 🏡

A full-stack Airbnb-style listing platform built with Node.js, Express, and MongoDB. Users can sign up, browse property listings, create their own listings with image uploads, and leave reviews.

## Live Demo
[View the deployed app](https://homistay-09.onrender.com/listings)

## Features
- User authentication (signup/login) with secure session-based auth
- Create, edit, and delete property listings
- Image upload and hosting via Cloudinary
- Reviews and ratings on listings
- Server-side rendered UI with EJS templating
- Owner-based authorization (only listing owners can edit/delete their own listings)

## Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose (hosted on MongoDB Atlas)
- **Templating:** EJS with ejs-mate for layouts
- **Auth:** Passport.js (local strategy)
- **Image Storage:** Cloudinary + Multer
- **Validation:** Joi
- **Deployment:** Render

## Getting Started Locally

1. Clone the repo

​```
git clone https://github.com/tanay09-tech/Homistay-09.git
cd Homistay-09
​```

2. Install dependencies

​```
npm install
​```

3. Create a `.env` file in the root (see `.env.example` for required variables):

​```
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
​```

4. Run the app

​```
npm start
​```

5. Visit `http://localhost:8080`

## License
This project is for educational/portfolio purposes.


