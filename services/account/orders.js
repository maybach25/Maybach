import apiClient from '../apiClient';
export async function getOrders() {
  try {
    const response = await apiClient.get('/orders');
    return response.data?.data || [];
  } catch (error) {
    console.error('Error fetching orders:', error);
    return [];
  }
}
