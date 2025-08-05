import { create } from 'zustand';
import { Customer, CustomerStatus } from '@/types';
import { 
  getCustomers, 
  createCustomer, 
  updateCustomer as updateCustomerDB, 
  deleteCustomer as deleteCustomerDB 
} from '@/lib/firestore-schema';

interface CustomerState {
  customers: Customer[];
  selectedCustomers: string[];
  loading: boolean;
  error: string | null;
  filters: {
    status?: CustomerStatus;
    mediaType?: string;
    teamId?: string;
    assignedTo?: string;
    search?: string;
  };
  
  // Data Actions
  fetchCustomers: (filters?: { assignedTo?: string; teamId?: string; status?: string; media?: string }) => Promise<void>;
  
  // State Actions
  setCustomers: (customers: Customer[]) => void;
  addCustomer: (customer: Customer) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  removeCustomer: (id: string) => void;
  setSelectedCustomers: (ids: string[]) => void;
  toggleCustomerSelection: (id: string) => void;
  clearSelection: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setFilters: (filters: Partial<CustomerState['filters']>) => void;
  clearFilters: () => void;
}

export const useCustomerStore = create<CustomerState>((set, get) => ({
  customers: [],
  selectedCustomers: [],
  loading: false,
  error: null,
  filters: {},
  
  // Firebase Data Actions
  fetchCustomers: async (filters) => {
    set({ loading: true, error: null });
    
    try {
      const data = await getCustomers(filters);
      set({ customers: data as Customer[], loading: false });
    } catch (error: unknown) {
      console.error('고객 데이터 로딩 에러:', error);
      set({ error: error instanceof Error ? error.message : '고객 데이터를 불러오는 중 오류가 발생했습니다.', loading: false });
    }
  },
  
  // State Actions
  setCustomers: (customers) => set({ customers }),
  
  addCustomer: (customer) => 
    set((state) => ({ customers: [...state.customers, customer] })),
  
  updateCustomer: (id, updates) =>
    set((state) => ({
      customers: state.customers.map((customer) =>
        customer.id === id ? { ...customer, ...updates } : customer
      ),
    })),
  
  removeCustomer: (id) =>
    set((state) => ({
      customers: state.customers.filter((customer) => customer.id !== id),
      selectedCustomers: state.selectedCustomers.filter((selectedId) => selectedId !== id),
    })),
  
  setSelectedCustomers: (ids) => set({ selectedCustomers: ids }),
  
  toggleCustomerSelection: (id) =>
    set((state) => ({
      selectedCustomers: state.selectedCustomers.includes(id)
        ? state.selectedCustomers.filter((selectedId) => selectedId !== id)
        : [...state.selectedCustomers, id],
    })),
  
  clearSelection: () => set({ selectedCustomers: [] }),
  
  setLoading: (loading) => set({ loading }),
  
  setError: (error) => set({ error }),
  
  setFilters: (filters) =>
    set((state) => ({ filters: { ...state.filters, ...filters } })),
  
  clearFilters: () => set({ filters: {} }),
}));