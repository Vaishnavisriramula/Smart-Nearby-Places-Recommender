# Smart Nearby Places Recommender

A modern, location-based web application that intelligently recommends nearby places based on user mood using real-time geolocation and OpenStreetMap APIs.

## Overview
This project delivers a personalized recommendation experience by combining user mood and real-time location to suggest relevant nearby places. It demonstrates practical frontend development, API integration, and geospatial data handling in a real-world scenario.

## Key Features

* **Real-Time Geolocation**
  Fetches user's live location using browser APIs

* **Mood-Based Filtering**
  Provides recommendations based on selected mood:
  * Work → Cafés
  * Date → Restaurants
  * Quick Bite → Fast Food
  * Budget → Affordable Dining

* **Nearby Place Discovery**
  Retrieves nearby locations using OpenStreetMap (Overpass API)

* **Distance Calculation**
  Calculates distance between user and places using Haversine formula

* **Modern UI/UX**
  Clean, responsive, and user-friendly interface

##Tech Stack
* **Frontend:** React.js
* **Language:** JavaScript (ES6+)
* **API:** OpenStreetMap (Overpass API)
* **Styling:** CSS3
* **Concepts Used:**
  * Geolocation API
  * Asynchronous programming (fetch / async-await)

## System Flow
User selects mood
→ App fetches current location
→ Generates query based on mood
→ Calls Overpass API
→ Receives nearby places data
→ Calculates distance
→ Displays results dynamically

## Installation & Setup
Clone the repository:
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```
Install dependencies:
```bash
npm install
```
Run the application:
```bash
npm start
```
## Key Highlights
* Developed a real-world location-based recommendation system
* Integrated external APIs and handled asynchronous data efficiently
* Implemented geospatial logic for distance calculation
* Designed with a focus on usability and clean UI

## Future Enhancements
*  Add interactive map integration
*  Include ratings and reviews
*  Implement sorting (nearest / best)
*  Add favorites functionality
*  Add search feature

## Author
**Vaishnavi Sriramula**

## License
This project is open-source and intended for learning and development purposes.
# Smart-Nearby-Places-Recommender
A React-based web application that recommends nearby places based on user mood using real-time geolocation and OpenStreetMap APIs.
