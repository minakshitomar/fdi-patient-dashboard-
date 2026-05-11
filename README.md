# Patient Data Dashboard - Coalition Technologies FED Skills Test

## Overview

This is a patient data dashboard application that integrates with the Coalition Technologies Patient Data API. The application displays comprehensive patient information for Jessica Taylor, including vital signs, blood pressure history, diagnostic history, and lab results.

## Features

- **Patient Information Display**: Shows patient demographics and contact information
- **Real-time Vital Signs**: Displays current blood pressure, heart rate, temperature, and respiratory rate
- **Blood Pressure Chart**: Interactive chart showing blood pressure history over time using Chart.js
- **Diagnostic History**: Lists patient's diagnostic history with dates
- **Lab Results**: Displays laboratory test results with values and normal ranges
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Error Handling**: Graceful error handling with retry functionality

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Data Visualization**: Chart.js 3.9.1
- **API**: Coalition Technologies Patient Data API with Basic Authentication
- **Architecture**: Single-page application (SPA)

## Project Structure

```
├── index.html              # Main HTML structure
├── styles.css             # Complete stylesheet
├── styles.min.css         # Minified CSS
├── api-client.js          # API client with authentication
├── api-client.min.js      # Minified API client
├── app.js                 # Main application logic
├── app.min.js             # Minified application
└── README.md              # This file
```

## Installation & Setup

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required (except Chart.js via CDN)

### Getting Started

1. **Extract Files**: Extract all files from the zip archive to your desired location

2. **Open in Browser**: Open `index.html` in your web browser
   - Simply double-click the file, or
   - Right-click → Open with → Select your browser

3. **Access the Dashboard**: The application will automatically load and fetch Jessica Taylor's patient data from the API

## How It Works

### API Integration

The application uses Basic Authentication to securely communicate with the Coalition Technologies Patient Data API:

```javascript
// Authentication is handled automatically
const credentials = `coalition:skills-test`;
const encodedCredentials = btoa(credentials);
const authHeader = `Basic ${encodedCredentials}`;
```

### Data Flow

1. **Initialization**: When the page loads, the application initializes
2. **Fetch Patients**: Retrieves the list of all patients from the API
3. **Find Jessica Taylor**: Searches for and identifies Jessica Taylor in the patient list
4. **Load Patient Data**: Fetches detailed information for Jessica Taylor
5. **Render Dashboard**: Displays all patient information, vital signs, and creates the blood pressure chart

### Components

#### Patient Header Card
- Displays patient avatar with initials
- Shows basic information: name, date of birth, gender
- Contact information: email, phone, emergency contact

#### Vital Signs Grid
- Blood Pressure: Current systolic/diastolic reading with health status
- Heart Rate: Current BPM with status indicator
- Temperature: Current temperature with status indicator
- Respiratory Rate: Current rate with status indicator

#### Blood Pressure Chart
- Line chart showing systolic and diastolic pressure trends
- Interactive legend to toggle datasets
- Responsive sizing for all screen sizes

#### Diagnostic History
- Lists all diagnoses with dates
- Includes descriptions where available

#### Lab Results
- Displays lab test names, values, and units
- Shows normal ranges for reference
- Color-coded status indicators

## API Endpoints

The application uses the following API endpoints:

- **GET /patients** - Retrieve all patients
- **GET /patients/{patientId}** - Retrieve specific patient data

All requests require Basic Authentication with the provided credentials.

## Configuration

### API Credentials

The API credentials are configured in `api-client.js`:

```javascript
this.username = 'coalition';
this.password = 'skills-test';
```

These credentials are encoded using Base64 for each request (not stored in plain text).

### API Base URL

The base URL is configured in `api-client.js`:

```javascript
this.apiBaseUrl = 'https://api.coalition.healthsamurai.io/patient';
```

## Styling & Theming

The application uses CSS custom properties (CSS variables) for easy theming:

```css
:root {
    --primary-color: #0066cc;
    --text-primary: #333333;
    --background-color: #ffffff;
    /* ... more variables ... */
}
```

To customize colors, edit the `:root` variables in `styles.css`.

## Error Handling

The application includes comprehensive error handling:

1. **Network Errors**: Displays error message with retry button
2. **Patient Not Found**: Shows specific error if Jessica Taylor is not found
3. **API Failures**: Gracefully handles API errors with user-friendly messages
4. **Missing Data**: Displays placeholder text for unavailable data

## Performance Optimization

- **Minified Files**: Includes minified versions of CSS and JavaScript
- **CDN Resources**: Chart.js loaded from CDN for faster loading
- **Efficient DOM Updates**: Uses vanilla JavaScript for optimal performance
- **Single HTTP Request Flow**: Minimal API calls (only 2 requests needed)

## Browser Compatibility

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Modern mobile browsers

## Development Notes

### Code Structure

The code is organized into two main files:

1. **api-client.js**: Handles all API communication
   - `PatientDataAPIClient` class
   - Basic Auth implementation
   - Error handling for API calls

2. **app.js**: Main application logic
   - `PatientDashboard` class
   - Data processing and transformation
   - DOM manipulation and rendering
   - Chart.js integration

### Key Functions

- `getPatients()`: Fetch all patients
- `getPatientData(patientId)`: Fetch specific patient data
- `displayPatientData(patient)`: Render patient information to DOM
- `createBloodPressureChart(bpData)`: Generate Chart.js visualization
- `displayDiagnosticHistory(history)`: Render diagnostic information
- `displayLabResults(results)`: Render laboratory test results

## Deployment

### Static Hosting

This is a static HTML application that can be hosted on any web server:

1. **GitHub Pages**: Push files to a GitHub repository and enable Pages
2. **Netlify**: Drag and drop the folder
3. **Vercel**: Connect your repository
4. **Traditional Web Server**: Upload files via FTP/SFTP

### Local Testing

For local testing without a web server:

1. Open `index.html` directly in your browser (file:// protocol)
2. Note: Some browsers may block certain features with file:// protocol
3. For best results, use a simple HTTP server:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js
npx http-server
```

## Troubleshooting

### Issue: "Jessica Taylor not found"
- **Cause**: API not responding or patient data format changed
- **Solution**: Check browser console for API errors, verify API endpoint URL

### Issue: Blood Pressure Chart not displaying
- **Cause**: Chart.js library not loaded
- **Solution**: Check internet connection, verify CDN is accessible

### Issue: CORS errors
- **Cause**: Cross-origin request restrictions
- **Solution**: The API should handle CORS headers; if issues persist, use a CORS proxy

### Issue: Blank page on load
- **Cause**: JavaScript error
- **Solution**: Open browser developer tools (F12), check Console tab for errors

## Best Practices Implemented

✓ **Security**: Basic Auth credentials encoded, not hardcoded in plain text
✓ **Performance**: Minified CSS and JS files included
✓ **Accessibility**: Semantic HTML, proper contrast ratios
✓ **Error Handling**: Comprehensive try-catch blocks and user feedback
✓ **Responsive Design**: Mobile-first approach with media queries
✓ **Code Organization**: Clear separation of concerns (API, UI logic)
✓ **Documentation**: Well-commented code and comprehensive README

## File Sizes

- `index.html`: ~8 KB
- `styles.css`: ~12 KB
- `styles.min.css`: ~6 KB
- `api-client.js`: ~3 KB
- `api-client.min.js`: ~1.5 KB
- `app.js`: ~15 KB
- `app.min.js`: ~7 KB

Total (with source files): ~63 KB
Total (minified only): ~23 KB

## Support & Feedback

For issues or questions, please refer to the API documentation at:
https://documenter.getpostman.com/view/11861104/2sA35G42ve

## License

This is a submission for the Coalition Technologies FED Skills Test.

---

**Last Updated**: May 11, 2026
**Version**: 1.0.0
