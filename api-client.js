/**
 * API Client for Coalition Technologies Patient Data API
 * Handles authentication and API requests
 */

class PatientDataAPIClient {
    constructor() {
        // API Configuration
        this.apiBaseUrl = 'https://fedskillstest.coalitiontechnologies.workers.dev';
        this.username = 'coalition';
        this.password = 'skills-test';
    }

    /**
     * Create Basic Auth header
     */
    createAuthHeader() {
        const credentials = `${this.username}:${this.password}`;
        const encodedCredentials = btoa(credentials);
        return {
            'Authorization': `Basic ${encodedCredentials}`,
            'Content-Type': 'application/json'
        };
    }

    /**
     * Fetch all patients
     */
    async getPatients() {
        try {
            console.log('Fetching patients from:', this.apiBaseUrl);
            const response = await fetch(`${this.apiBaseUrl}`, {
                method: 'GET',
                headers: this.createAuthHeader()
            });

            if (!response.ok) {
                console.error('API Response Error:', response.status, response.statusText);
                const errorText = await response.text();
                console.error('Error details:', errorText);
                throw new Error(`API Error: ${response.status} ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching patients:', error);
            console.error('Error message:', error.message);
            throw error;
        }
    }

    /**
     * Get specific patient data
     */
    async getPatientData(patientId) {
        try {
            const response = await fetch(`${this.apiBaseUrl}/${patientId}`, {
                method: 'GET',
                headers: this.createAuthHeader()
            });

            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`Error fetching patient data for ID: ${patientId}:`, error);
            throw error;
        }
    }

    /**
     * Get patient with history
     */
    async getPatientWithHistory(patientId) {
        try {
            const response = await fetch(`${this.apiBaseUrl}/${patientId}/history`, {
                method: 'GET',
                headers: this.createAuthHeader()
            });

            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`Error fetching patient history for ID: ${patientId}:`, error);
            throw error;
        }
    }

    /**
     * Generic fetch method for any API endpoint
     */
    async fetch(endpoint, options = {}) {
        try {
            const url = endpoint.startsWith('http') ? endpoint : `${this.apiBaseUrl}${endpoint}`;
            const response = await fetch(url, {
                ...options,
                headers: {
                    ...this.createAuthHeader(),
                    ...options.headers
                }
            });

            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API Fetch Error:', error);
            throw error;
        }
    }
}

// Create global API client instance
const apiClient = new PatientDataAPIClient();
