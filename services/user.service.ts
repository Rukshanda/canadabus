import { http } from "@/lib/http/http";

export interface User {
  id: number;
  name: string;
  email: string;
}

// Fetch all users
export const userService = {
  getAll: async (): Promise<User[]> => {
    return http.get<User[]>("/users");
  },

  getById: async (id: number): Promise<User> => {
    return http.get<User>(`/users/${id}`);
  },
};
