// useToast hook - Phase 9
import { useDispatch } from 'react-redux';
import { addNotification } from '../features/notification/notificationSlice';
import { v4 as uuidv4 } from 'uuid';

export const useToast = () => {
    const dispatch = useDispatch();

    const toast = (message, type = 'success', options = {}) => {
        const notification = {
            id: uuidv4(),
            message,
            type,
            timestamp: new Date().toISOString(),
            timeout: options.timeout || 3000,
            position: options.position || 'top-right',
        };

        dispatch(addNotification(notification));

        return notification;
    };

    return toast;
};
