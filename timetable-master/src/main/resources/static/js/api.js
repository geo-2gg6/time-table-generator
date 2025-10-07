// In: freyaros/timetable/timetable-1a9f0f35bc03addf6c0d3ea2a0d7c88f31226a51/src/main/resources/static/js/api.js

const API_BASE_URL = 'http://localhost:8080/api';

// Generic fetch function for GET requests that return JSON
async function fetchData(endpoint) {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`);
    if (!response.ok) {
        throw new Error(`Failed to fetch ${endpoint}. Status: ${response.status}`);
    }
    return response.json();
}

// Generic fetch function for POST requests that return JSON
async function postData(endpoint, data) {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `Failed to post to ${endpoint}`);
    }
    return response.json();
}

// Special function for the generate endpoint which has no response body
async function generateTimetable(divisionId) {
    const response = await fetch(`${API_BASE_URL}/timetables/generate/${divisionId}`, {
        method: 'POST'
    });
    if (!response.ok) {
        // Try to get a meaningful error message from the backend
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to generate timetable');
    }
    // Do not try to parse JSON, since the body is empty
}


// API function exports
const getTeachers = () => fetchData('teachers');
const createTeacher = (data) => postData('teachers', data);
const getDepartments = () => fetchData('departments');
const createDepartment = (data) => postData('departments', data);
const getSubjects = () => fetchData('subjects');
const createSubject = (data) => postData('subjects', data);
const getYears = () => fetchData('years');
const createYear = (data) => postData('years', data);
const getDivisions = () => fetchData('divisions');
const createDivision = (data) => postData('divisions', data);
const getTimetableForDivision = (id) => fetchData(`timetables/division/${id}`);