import { useQuery } from '@tanstack/react-query';
import { getUsers } from '../api/users';

export const useUsers = (page: number) => {
  return useQuery({
    queryKey: ['users', page],
    queryFn: () => getUsers(page),
    staleTime: 5 * 60 * 1000,
  });
};


