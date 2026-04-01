<<<<<<< HEAD
# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
=======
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
>>>>>>> d04d7931a460bde3ec3edee144a0debe6e1b6bfe
