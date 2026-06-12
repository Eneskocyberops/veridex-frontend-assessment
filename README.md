# Veridex Frontend Assessment

## Overview

This project was developed as part of the Veridex Frontend Development assessment.

The application demonstrates a simple data-fetching layer using a public mock API and includes loading, error, and success states. Data is retrieved from JSONPlaceholder and displayed in a user-friendly format using reusable React components.

## Features

* Fetches data from a public mock API
* Displays loading state while data is being retrieved
* Displays error state when a request fails
* Supports retrying failed requests
* Displays fetched data in a structured card layout
* Uses a custom React hook for data-fetching logic
* Separates API, UI, and state-management concerns

## Technology Stack

* React
* Vite
* JavaScript
* Fetch API

## Mock API Used

JSONPlaceholder

Endpoint:

https://jsonplaceholder.typicode.com/posts

## Project Structure

src/

* components/

  * Loading.jsx
  * ErrorState.jsx
  * PostCard.jsx
* hooks/

  * usePosts.js
* services/

  * api.js
* App.jsx

## Installation

Clone the repository:

git clone <repository-url>

Navigate into the project:

cd veridex-frontend-task

Install dependencies:

npm install

Start the development server:

npm run dev

Open the application in your browser using the URL displayed in the terminal.

## Implementation Notes

A custom hook was used to manage API requests and component state. API logic was separated into a dedicated service file to improve maintainability and readability. Error handling and retry functionality were included to provide a better user experience and demonstrate practical frontend engineering practices.
