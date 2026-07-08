/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { useMutation } from '@tanstack/vue-query';

/** constants */
import { AuthLanguage } from '@module-auth/constants/language';

/** utils */
import { isClientError } from '@module-base/utils/axiosHelper';

/** services */
import { authService } from '@module-auth/services';

/** stores */
import { useToastStore } from '@module-base/stores/useToastStore';

/** types */
import type { AxiosError } from 'axios';

export function useRegister() {
    const toast = useToastStore();

    return useMutation({
        mutationFn: authService.register,
        onSuccess: () => {
            toast.success(AuthLanguage.notify.register.success);
        },
        onError: (error: AxiosError) => {
            let message: string;
            switch (true) {
                case isClientError(error):
                    message = AuthLanguage.notify.register.error;
                    break;
                default:
                    message = AuthLanguage.notify.server.error;
            }
            toast.error(message);
        },
    });
}
