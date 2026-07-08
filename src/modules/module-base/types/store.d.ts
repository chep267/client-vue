/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** types */
import type { InternalAxiosRequestConfig } from 'axios';
import type { VSnackbar } from 'vuetify/components/VSnackbar';
import type { Locale, Theme } from '@module-base/types/data.d';

/** * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */
/** setting store */
type SettingStoreData = {
    locale: Locale;
    theme: Theme;
    api: {
        statusCode: number;
        queues: InternalAxiosRequestConfig[];
    };
};
type SettingStoreAction = {
    changeLocale: (locale?: Locale) => void;
    changeTheme: (theme?: Theme) => void;
    updateStatusCode: (code?: number) => void;
    addApiQueue: (apiConfig: InternalAxiosRequestConfig) => void;
    clearApiQueue: () => void;
};
export type SettingStore = {
    data: SettingStoreData;
    action: SettingStoreAction;
};

/** * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * * */
/** toast store */
type ToastStoreData = {
    show: boolean;
    message: string;
    duration: number;
    location: VSnackbar['location'];
    color: VSnackbar['color'];
};
type ToastStoreAction = {
    close: () => void;
    open: (data?: Partial<ToastStoreData>) => void;
    setData: (data?: Partial<ToastStoreData>) => void;
    success(message?: string, options?: Partial<Omit<ToastStoreData, 'message' | 'show' | 'color'>>): void;
    error(message?: string, options?: Partial<Omit<ToastStoreData, 'message' | 'show' | 'color'>>): void;
    warning(message?: string, options?: Partial<Omit<ToastStoreData, 'message' | 'show' | 'color'>>): void;
};
export type ToastStore = {
    data: ToastStoreData;
    action: ToastStoreAction;
};
