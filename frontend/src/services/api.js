/**
 * API Service for Banker's Algorithm
 */

import axios from 'axios';

const API_BASE = '/api';

export const runSimulation = async (data) => {
    try {
        const response = await axios.post(`${API_BASE}/run`, data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const requestResources = async (data) => {
    try {
        const response = await axios.post(`${API_BASE}/request`, data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const calculateNeed = async (data) => {
    try {
        const response = await axios.post(`${API_BASE}/calculate-need`, data);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const fetchHistory = async () => {
    try {
        const response = await axios.get(`${API_BASE}/history`);
        return response.data;
    } catch (error) {
        throw error;
    }
};
