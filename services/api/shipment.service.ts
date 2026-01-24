import { apiClient } from '@/lib/axios';

export const getShipments = async (params: {
  page?: number;
  pageSize?: number;
  status?: string;
  trackingCode?: string;
}) => {
  return apiClient.get('/shipments', { params });
};

export const getShipmentById = async (id: string) => {
  return apiClient.get(`/shipments/${id}`);
};

export const createShipment = async (data: any) => {
  return apiClient.post('/shipments', data);
};

export const trackShipmentPublic = async (trackingId: string) => {
  return apiClient.get(`/shipments/public/${trackingId}/shipment`);
};

export const getShipmentAnalytics = async (duration?: string) => {
  return apiClient.get('/shipments/analytics/status', {
    params: { Duration: duration }
  });
};
