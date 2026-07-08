/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { defineStore } from 'pinia';
import Cookies from 'js-cookie';

/** constants */
import { AppKey } from '@module-base/constants/env';

/** utils */
import { registerStore } from '@module-base/utils/store';

const defaultData: Readonly<App.ModuleAuth.Store.AuthStore['data']> = {
    user: null,
    prePath: '/',
    token: Cookies.get(AppKey.token) ?? '',
};

export const useAuthStore = defineStore<
    'auth-store',
    App.ModuleAuth.Store.AuthStore['data'],
    App.ModuleAuth.Store.AuthStore['getter'],
    App.ModuleAuth.Store.AuthStore['action']
>('auth-store', {
    state: () => {
        return structuredClone(defaultData);
    },
    getters: {
        isAuthentication(state) {
            return Boolean(state.user);
        },
    },
    actions: {
        setData(data) {
            if (!data) return;
            this.$patch(data);
        },
        refreshToken() {
            this.token = Cookies.get(AppKey.token) ?? '';
        },
    },
});

registerStore(() => {
    useAuthStore().$reset();
});
