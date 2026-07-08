/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import Cookies from 'js-cookie';
import axios from 'axios';
import { defineStore } from 'pinia';

/** constants */
import { AppKey } from '@module-base/constants/env';

/** utils */
import { getDeviceLocale } from '@module-base/utils/getDeviceLocale';
import { getDeviceTheme } from '@module-base/utils/getDeviceTheme';
import { registerStore } from '@module-base/utils/store';

const defaultData: Readonly<App.ModuleBase.Store.SettingStore['data']> = {
    locale: getDeviceLocale(),
    theme: getDeviceTheme(),
    api: {
        statusCode: axios.HttpStatusCode.Ok,
        queues: [],
    },
};

export const useSettingStore = defineStore<
    'setting-store',
    App.ModuleBase.Store.SettingStore['data'],
    any,
    App.ModuleBase.Store.SettingStore['action']
>('setting-store', {
    state: () => structuredClone(defaultData),
    actions: {
        changeLocale(locale = defaultData.locale) {
            Cookies.set(AppKey.locale, locale);
            this.locale = locale;
        },
        changeTheme(theme = defaultData.theme) {
            Cookies.set(AppKey.theme, theme);
            this.theme = theme;
        },
        updateStatusCode(code = axios.HttpStatusCode.Ok) {
            this.api.statusCode = code;
        },
        addApiQueue(apiConfig) {
            this.api.queues.push(apiConfig);
        },
        clearApiQueue() {
            this.api.queues.length = 0;
            this.api.queues = [];
        },
    },
});

registerStore(() => {
    useSettingStore().$reset();
});
