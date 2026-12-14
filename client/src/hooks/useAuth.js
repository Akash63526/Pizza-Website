// useAuth hook - Phase 10
import { useSelector } from 'react-redux';
import { useMemo } from 'react';

export const useAuth = () => {
    const { user, isAuthenticated, isLoading } = useSelector((state) => state.auth);

    return useMemo(() => ({
        isAuthenticated,
        user,
        isLoading,
        isAdmin: user?.role === 'admin',
        isChef: user?.role === 'chef',
        isCustomer: user?.role === 'customer',
        isCourier: user?.role === 'courier',
    }), [user, isAuthenticated, isLoading]);
};

