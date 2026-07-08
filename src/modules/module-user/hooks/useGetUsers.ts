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

export function useGetUsers(payload: App.ModuleUser.Api.UserService['Gets']['Payload'] = {}) {
    return useQuery({
        queryKey: [UserQueryKey.users, payload],
        queryFn: () => userServices.gets(payload),
    });
}
