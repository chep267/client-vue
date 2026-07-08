/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { createRouter, createWebHistory } from 'vue-router';

/** constants */
import { AccountState } from '@module-auth/constants/status';
import { AuthRouterPath } from '@module-auth/constants/path';
import { GlobalRouterPath } from '@module-global/constants/path';

/** store */
import { useAuthStore } from '@module-auth/stores/useAuthStore';

/** screens */
const StartScreen = () => import('@module-auth/screens/StartScreen.vue');
const NotFoundScreen = () => import('@module-global/screens/NotFoundScreen.vue');
const AuthScreen = () => import('@module-auth/screens/AuthScreen.vue');
const FeedScreen = () => import('@module-global/screens/FeedScreen.vue');
const MessengerScreen = () => import('@module-global/screens/MessengerScreen.vue');
const CalendarScreen = () => import('@module-calendar/screens/CalendarScreen.vue');

export const router = createRouter({
    history: createWebHistory(),
    scrollBehavior: (_to, _from, savedPosition) => {
        return savedPosition || { top: 0 };
    },
    routes: [
        /** authentication */
        {
            name: AuthRouterPath.signin,
            path: AuthRouterPath.signin,
            component: AuthScreen,
            meta: { requireAuth: false },
        },
        {
            name: AuthRouterPath.register,
            path: AuthRouterPath.register,
            component: AuthScreen,
            meta: { requireAuth: false },
        },
        {
            name: AuthRouterPath.recover,
            path: AuthRouterPath.recover,
            component: AuthScreen,
            meta: { requireAuth: false },
        },
        {
            name: AuthRouterPath.start,
            path: AuthRouterPath.start,
            component: StartScreen,
            meta: { requireAuth: false },
        },

        /** main */
        {
            name: GlobalRouterPath.feed,
            path: GlobalRouterPath.feed,
            component: FeedScreen,
            meta: { requireAuth: true },
        },
        {
            name: GlobalRouterPath.messenger,
            path: GlobalRouterPath.messenger,
            component: MessengerScreen,
            meta: { requireAuth: true },
        },
        {
            name: GlobalRouterPath.calendar,
            path: GlobalRouterPath.calendar,
            component: CalendarScreen,
            meta: { requireAuth: true },
        },
        {
            name: GlobalRouterPath.notFound,
            path: GlobalRouterPath.notFound,
            component: NotFoundScreen,
            meta: { requireAuth: true },
        },
        {
            path: '/:catchAll(.*)',
            component: NotFoundScreen,
            meta: { requireAuth: true },
        },
    ],
});

router.beforeEach((to) => {
    const { isAuthentication, token, setData } = useAuthStore();
    const accountState = isAuthentication
        ? AccountState.signedIn
        : Boolean(token)
          ? AccountState.reSignin
          : AccountState.signin;

    const requireAuth = Boolean(to.meta.requireAuth);

    switch (true) {
        case accountState === AccountState.signin && requireAuth: {
            /** not logged in, return to log in  */
            setData({ prePath: to.path });
            return { path: AuthRouterPath.signin };
        }
        case accountState === AccountState.reSignin && to.path !== AuthRouterPath.start: {
            /** already logged in, get session */
            setData({ prePath: requireAuth ? to.path : GlobalRouterPath.home });
            return { path: AuthRouterPath.start };
        }
        case accountState === AccountState.signedIn && (!requireAuth || to.path === GlobalRouterPath.home): {
            /** logged in and go home */
            return { path: GlobalRouterPath.default };
        }
        default: // nothing
    }
});
