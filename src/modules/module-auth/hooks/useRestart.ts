/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import Cookies from 'js-cookie';
import { useRouter } from 'vue-router';
import { useMutation } from '@tanstack/vue-query';

/** constants */
import { AppKey } from '@module-base/constants/env';
import { AuthRouterPath } from '@module-auth/constants/path';
import { AuthLanguage } from '@module-auth/constants/language';

/** utils */
import { isClientError } from '@module-base/utils/axiosHelper';

/** services */
import { authService } from '@module-auth/services';

/** stores */
import { useAuthStore } from '@module-auth/stores/useAuthStore';
import { useToastStore } from '@module-base/stores/useToastStore';

/** types */
import type { AxiosError } from 'axios';

export function useRestart() {
    const { push } = useRouter();
    const toast = useToastStore();
    const authStore = useAuthStore();

    return useMutation({
        mutationFn: authService.restart,
        onSuccess: (response) => {
            const user = response.data.data;
            const { token } = response.data.metadata;
            Cookies.set(AppKey.token, token.value);
            authStore.setData({ user, token: token.value });
            push(authStore.prePath);
        },
        onError: (error: AxiosError) => {
            let message: string;
            switch (true) {
                case isClientError(error):
                    message = AuthLanguage.notify.refresh.error;
                    break;
                default:
                    message = AuthLanguage.notify.server.error;
                    break;
            }

            toast.error(message);
            Cookies.remove(AppKey.token);
            authStore.setData({ user: null, prePath: '/' });
            push(AuthRouterPath.signin);
        },
    });
}
