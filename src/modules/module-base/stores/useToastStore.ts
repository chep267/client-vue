/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { defineStore } from 'pinia';

/** constants */
import { BaseLanguage } from '@module-base/constants/language';
import { AppTimer } from '@module-base/constants/config';

/** utils */
import { registerStore } from '@module-base/utils/store';

const defaultData: Readonly<App.ModuleBase.Store.ToastStore['data']> = {
    show: false,
    message: BaseLanguage.component.label.develop,
    duration: AppTimer.notifyDuration,
    location: 'top right',
    color: '',
};

export const useToastStore = defineStore<
    'toast-store',
    App.ModuleBase.Store.ToastStore['data'],
    any,
    App.ModuleBase.Store.ToastStore['action']
>('toast-store', {
    state: () => structuredClone(defaultData),
    actions: {
        setData(data) {
            if (!data) return;
            this.$patch(data);
        },
        close() {
            this.show = false;
        },
        open(data = {}) {
            this.setData({
                ...data,
                show: true,
            });
        },
        success(message = '', options = {}) {
            this.open({
                ...options,
                message,
                color: 'success',
            });
        },
        error(message = '', options = {}) {
            this.open({
                ...options,
                message,
                color: 'error',
            });
        },
        warning(message = '', options = {}) {
            this.open({
                ...options,
                message,
                color: 'warning',
            });
        },
    },
});

registerStore(() => {
    useToastStore().$reset();
});
