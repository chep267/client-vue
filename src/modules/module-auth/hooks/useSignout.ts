/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import Cookies from 'js-cookie';
import { useRouter } from 'vue-router';
import { useMutation, useQueryClient } from '@tanstack/vue-query';

/** constants */
import { AppKey } from '@module-base/constants/env';

/** utils */
import { resetStores } from '@module-base/utils/store';

/** services */
import { authService } from '@module-auth/services';

/** stores */
import { useAuthStore } from '@module-auth/stores/useAuthStore';

export function useSignout() {
    const { push } = useRouter();
    const queryClient = useQueryClient();
    const authStore = useAuthStore();

    return useMutation({
        mutationFn: authService.signout,
        onSettled: () => {
            resetStores();
            queryClient.clear();
            Cookies.remove(AppKey.token);
            authStore.setData({ user: null, prePath: '/', token: '' });
            push('/').then();
        },
    });
}
