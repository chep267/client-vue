/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { useQuery } from '@tanstack/vue-query';

/** constants */
import { UserQueryKey } from '@module-user/constants/query';

/** services */
import { userServices } from '@module-user/services/api';

export function useGetUser(uid: string = '') {
    return useQuery({
        queryKey: [UserQueryKey.user, { uid }],
        queryFn: () => userServices.getOne({ uid }),
        enabled: !!uid,
        staleTime: Infinity,
        gcTime: 1000 * 60 * 15,
    });
}
