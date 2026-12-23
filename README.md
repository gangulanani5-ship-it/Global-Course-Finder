# Overseas Study

A responsive React web application that helps students explore overseas education services and submit study-related enquiries.

## Project Overview

Overseas Study is a frontend demonstration project designed to simplify the process of exploring overseas education assistance services. Users can browse available services, view details, and submit enquiries through a validated request form.

## Features

- Browse three overseas education services.
- Search services by name.
- Filter services by category.
- View detailed service information, pricing, and duration.
- Submit service enquiries using a validated form.
- Display a confirmation page after successful submission.
- Navigate between pages using back buttons.
- Responsive design for mobile and desktop screens.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Vite
- npm

## Project Structure

```text
OverseasStudy/
├── public/
├── src/
│   ├── components/
│   │   └── BackButton.jsx
│   ├── data/
│   │   └── services.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Details.jsx
│   │   ├── Request.jsx
│   │   └── Confirmation.jsx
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
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd OverseasStudy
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

Home → Service Details → Service Request → Confirmation

## Project Scope

This is a frontend demonstration project using fictional service data. It does not include a backend, database, live booking, or payment integration.

## Developer

Developed as a React.js frontend project.


## Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Service Details
![Service Details](screenshots/details.png)

### Service Request
![Service Request](screenshots/request.png)

### Confirmation Page
![Confirmation](screenshots/confirmation.png)

