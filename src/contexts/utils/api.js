import { API_BASE_URL } from '../lib/config';

export const propertyAPI = {
  // Get all properties with optional filters
  async getProperties(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    const response = await fetch(`${API_BASE_URL}/properties?${queryParams}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch properties');
    }
    
    return response.json();
  },

  // Get single property by ID
  async getPropertyById(id) {
    const response = await fetch(`${API_BASE_URL}/properties/${id}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch property');
    }
    
    return response.json();
  },

  // Create new property (if needed)
  async createProperty(propertyData) {
    const response = await fetch(`${API_BASE_URL}/properties`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(propertyData),
    });
    
    if (!response.ok) {
      throw new Error('Failed to create property');
    }
    
    return response.json();
  },

  // Update property
  async updateProperty(id, propertyData) {
    const response = await fetch(`${API_BASE_URL}/properties/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(propertyData),
    });
    
    if (!response.ok) {
      throw new Error('Failed to update property');
    }
    
    return response.json();
  },

  // Delete property
  async deleteProperty(id) {
    const response = await fetch(`${API_BASE_URL}/properties/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete property');
    }
    
    return response.json();
  },
};
     export default propertyAPI;