# Job Application Tracker (Lite) – Next.js

A simple Job Finder & Job Tracker application built with Next.js, TypeScript, and Tailwind CSS.
Users can browse available jobs, filter them, and save applied jobs locally.

## Features

Browse available jobs

Filter jobs by:

Company name

Job type

Salary range

Distance

Calculate job distance from a fixed location

Apply to jobs

View applied jobs

Remove applied jobs

Data persistence using localStorage

## Demo Video

https://github.com/kaushik038/job-application-tracker/blob/main/Screen%20Recording%202026-03-06%20at%204.32.47%E2%80%AFPM.mov

## Project Structure

```
app/
page.tsx # Home page
dashboard/page.tsx # Job listing page
appliedJob/page.tsx # Applied jobs page

components/
JobCard.tsx # Job card UI

assets/
json/jobList.json # Job data

utils/
helper.ts # Distance calculation

store/
index.ts # Local storage helper

type.d.ts # Job type definitions
```

## Setup Instructions

```bash
npm install
```

## Run development server

```bash
npm run dev
```

### Open the browser:

```
http://localhost:3000
```

## Architecture Decisions

Client-side Filtering

Filtering is handled in React state rather than a backend API.

### Advantages:

Faster development

Simple logic

No server dependency

### Trade-off:

Not scalable for very large datasets.

## Local Storage for Persistence

Used localStorage instead of backend database.

### Advantages:

No authentication required

Simple to implement

### Trade-off:

Data is device-specific

Not synced across devices.

## Component-based UI

Reusable components like:

JobCard

This improves maintainability and separation of concerns.

## What I Would Do Next

### If this project continued, I would:

## Backend Integration

Create a backend using NestJS for:

job APIs

user authentication

job applications

## Database

Use a database such as:

PostgreSQL

MongoDB

## Authentication

### Add:

login/signup

user profile

saved jobs per user

Map Integration

### Use:

Google Maps

Mapbox

To show job locations visually.

## Performance Improvements

Server-side filtering

Pagination

Infinite scroll

## UI Improvements

Sticky filters

Job detail page

Apply confirmation

Animations
