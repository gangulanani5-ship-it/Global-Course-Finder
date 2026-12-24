# Global Course Finder

A responsive React application that helps students explore postgraduate courses and universities across international study destinations.

## Project Overview

Global Course Finder is a frontend application developed as part of a Mobile App Development assessment. It allows students to search for courses, explore universities, view course information, and save interesting courses to a personal shortlist.

The application uses publicly available university information and official university website links.

## Features

- Browse postgraduate courses from international universities.
- Search courses by course name, university, or country.
- Filter courses by study destination.
- View detailed course information.
- Check course duration, tuition fees, and eligibility requirements.
- Visit official university websites for additional information.
- Add courses to a shortlist.
- Remove courses from the shortlist.
- Save shortlisted courses using browser localStorage.
- Responsive design for mobile and desktop screens.

## Study Destinations

- United Kingdom
- Australia
- Canada

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Vite
- npm
- Browser localStorage

## Project Structure

```text
GlobalCourseFinder/
├── public/
├── src/
│   ├── components/
│   │   ├── BackButton.jsx
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   ├── data/
│   │   └── courses.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Explore.jsx
│   │   ├── CourseDetails.jsx
│   │   └── Shortlist.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/gangulanani5-ship-it/Global-Course-Finder.git
```

### 2. Navigate to the project folder

```bash
cd Global-Course-Finder
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## Application Flow

Home → Explore Courses → Course Details → My Shortlist

## Application Screenshots

### 1. Home Page

![Home Page](screenshots/home.png)

### 2. Explore Courses

![Explore Courses](screenshots/explore.png)

### 3. Course Details

![Course Details](screenshots/coursedetails.png)

### 4. My Shortlist

![My Shortlist](screenshots/shortlisted.png)

## Data Sources

Course information is based on publicly available information from official university websites.

- [University of Birmingham](https://www.birmingham.ac.uk/)
- [University of Melbourne](https://study.unimelb.edu.au/)
- [University of Toronto](https://mscac.utoronto.ca/)
- [University of Alberta](https://www.ualberta.ca/)

Students should verify the latest tuition fees, admission requirements, and course information directly with the respective universities.

## Project Scope

This is a frontend demonstration application. It does not include a backend, database, authentication, payment processing, or live university admission services.

Shortlisted courses are stored locally in the user's browser using localStorage.

## GitHub Repository

[Global Course Finder – GitHub](https://github.com/gangulanani5-ship-it/Global-Course-Finder)

## Developer

Developed using React.js as part of a Mobile App Development.