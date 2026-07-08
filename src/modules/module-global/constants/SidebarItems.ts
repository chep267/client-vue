/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** icons */
import { mdiFacebookMessenger, mdiHome, mdiCalendarMonth } from '@mdi/js';

/** constants */
import { GlobalRouterPath } from '@module-global/constants/path';
import { GlobalLanguage } from '@module-global/constants/language';

export const SidebarItems: App.ModuleGlobal.Component.SidebarItemProps['item'][] = [
    {
        path: GlobalRouterPath.feed,
        name: GlobalLanguage.component.label.feed,
        icon: mdiHome,
    },
    {
        path: GlobalRouterPath.messenger,
        name: GlobalLanguage.component.label.messenger,
        icon: mdiFacebookMessenger,
    },
    {
        path: GlobalRouterPath.calendar,
        name: GlobalLanguage.component.label.calendar,
        icon: mdiCalendarMonth,
    },
];
