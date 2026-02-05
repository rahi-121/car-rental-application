import { carApi } from './api';

// Car Service (port 8082)
// Controllers:
// - PublicController @ /api/public
//   • GET /cars              -> list all variants (ApiResponse<List<CarVariant>>)
//   • GET /cars/{variantId}  -> single variant details (ApiResponse<CarVariant>)
// - AdminController  @ /api/admin
//   • POST   /companies
//   • GET    /companies
//   • POST   /variants
//   • PUT    /variants/{id}
//   • DELETE /variants/{id}
//   • GET    /cars/available/{variantId}
//   • POST   /cars?variantId=...&regNo=...
// All functions return the ApiResponse wrapper from backend.
// Public APIs
export const getAllVariants = async () => {
  console.log('API Call: GET /public/cars');
  const response = await carApi.get('/public/cars');
  console.log('API Response data:', response.data);
  return response.data?.data;
};

export const getVariant = async (id) => {
  const response = await carApi.get(`/public/cars/${id}`);
  return response.data?.data;
};

// Admin APIs
export const addCompany = async (companyData) => {
  const response = await carApi.post('/admin/companies', companyData);
  return response.data?.data;
};

export const getAllCompanies = async () => {
  const response = await carApi.get('/admin/companies');
  return response.data?.data;
};

export const addVariant = async (variantData) => {
  const response = await carApi.post('/admin/variants', variantData);
  return response.data?.data;
};

export const updateVariant = async (id, variantData) => {
  const response = await carApi.put(`/admin/variants/${id}`, variantData);
  return response.data?.data;
};

export const deleteVariant = async (id) => {
  const response = await carApi.delete(`/admin/variants/${id}`);
  return response.data?.data;
};

export const addCar = async (variantId, regNo) => {
  const response = await carApi.post(`/admin/cars?variantId=${variantId}&regNo=${encodeURIComponent(regNo)}`);
  return response.data?.data;
};

export const getAvailableCars = async (variantId) => {
  const response = await carApi.get(`/admin/cars/available/${variantId}`);
  return response.data?.data;
};
