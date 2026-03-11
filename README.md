# SmartCityGuide

## About the Project
SmartCityGuide is a web-based platform designed to be your intelligent travel companion for exploring India's hidden gems. It helps users discover the best destinations, plan perfect journeys with AI-optimized itineraries (using algorithms like TSP), track travel budgets, and get expert local recommendations. The project aims to provide smart routes, up-to-date city information, and a seamless travel planning experience.

## Programming Languages & Technologies Used
This project is built using standard frontend web technologies:
- **HTML5**: For structuring the web pages.
- **CSS3 / Bootstrap 5.3.0**: For responsive web design and styling components.
- **JavaScript (ES6 Modules)**: For application logic, handling data dynamically, and calculating AI-optimized routes.

## Requirements to Run the Project
Because this project uses ES6 Modules (which load JavaScript files dynamically), **it cannot be run by simply double-clicking the HTML files in your browser** due to strict CORS (Cross-Origin Resource Sharing) security policies. 

To run this project successfully, you must serve it through a local web server. You can choose any of the methods below:

### Method 1: Using VS Code Live Server (Recommended)
1. Open the project folder in **Visual Studio Code**.
2. Install the **Live Server** extension (Search for "Live Server" in the Extensions view `Ctrl+Shift+X`).
3. Right-click on `index.html` and select **"Open with Live Server"**.
4. The project will automatically open in your default browser at `http://127.0.0.1:5500`.

### Method 2: Using Python HTTP Server
If you have Python installed on your computer:
1. Open your terminal or command prompt.
2. Navigate to the project directory:
   ```bash
   cd path/to/SmartCityGuide
   ```
3. Start the built-in python server:
   ```bash
   # Python 3
   python -m http.server 8000
   ```
4. Open your web browser and go to `http://localhost:8000`.

## Features
- **Smart Routes**: Generate AI-optimized itineraries to visit multiple attractions efficiently using the TSP algorithm.
- **City Exploration**: Search and filter cities based on categories (Beach, Heritage, Hill Station, Adventure, Religious).
- **Budget Tracker**: Plan and track your trip expenses for different destinations.
- **Admin Dashboard**: Manage application data with built-in authentication securely.

## Verification
Once running on a local web server, you can verify it is working by opening your browser console (`F12`). There should be no CORS errors related to JavaScript module loading, and navigation (including login capabilities and admin access) will function perfectly.
