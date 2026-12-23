import http from './http';

// AUTH: these routes match the Spring Boot ProfileController used in this project.
export const authApi = {
  login: async (payload) => (await http.post('/login', payload)).data,
  register: async (payload) => (await http.post('/register', payload)).data,
  activate: async (token) => (await http.get('/activate', { params: { token } })).data,
};

export const categoryApi = {
  list: async () => (await http.get('/categories')).data,
  create: async (payload) => (await http.post('/categories', payload)).data,
  update: async (id, payload) => (await http.put(`/categories/${id}`, payload)).data,
  remove: async (id) => (await http.delete(`/categories/${id}`)).data,
};

export const budgetApi = {
  list: async (month) => (await http.get('/budgets', { params: { month } })).data,
  save: async (payload) => (await http.post('/budgets', payload)).data,
  remove: async (id) => (await http.delete(`/budgets/${id}`)).data,
};

export const accountApi = {
  forgot: async (email) => (await http.post('/forgot-password', { email })).data,
  reset: async (payload) => (await http.post('/reset-password', payload)).data,
  resend: async (email) => (await http.post('/resend-activation', { email })).data,
  change: async (payload) => (await http.post('/change-password', payload)).data,
};

// The DTOs call the date incomeDate / expenseDate.
const makeTransactionApi = (resource, dateField) => {
  const toDto = ({ date, ...rest }) => ({ ...rest, [dateField]: date });
  return {
    list: async () => (await http.get(`/${resource}`)).data,
    create: async (payload) => (await http.post(`/${resource}`, toDto(payload))).data,
    update: async (id, payload) => (await http.put(`/${resource}/${id}`, toDto(payload))).data,
    remove: async (id) => (await http.delete(`/${resource}/${id}`)).data,
  };
};

export const incomeApi = makeTransactionApi('incomes', 'incomeDate');
export const expenseApi = makeTransactionApi('expenses', 'expenseDate');

export const dashboardApi = {
  summary: async () => (await http.get('/dashboard')).data,
};

export const reminderApi = {
  send: async () => (await http.post('/notifications/send-reminder')).data,
};
