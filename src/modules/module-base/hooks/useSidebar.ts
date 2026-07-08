/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { onMounted, onUnmounted, reactive, computed } from 'vue';

/** constants */
import { SidebarState } from '@module-base/constants/status';

/** utils */
import { getCssVariable } from '@module-base/utils/shadcn';

export function useSidebar() {
    const mediaDevices: Record<'mobile' | 'tablet' | 'laptop', MediaQueryList | null> = {
        mobile: null,
        tablet: null,
        laptop: null,
    };

    const query = reactive({
        isMobile: false,
        isTablet: false,
        isLaptop: false,
        isDesktop: false,
    });

    const updateMatches = () => {
        const isMobile = !!mediaDevices.mobile?.matches;
        const isTablet = !!mediaDevices.tablet?.matches;
        const isLaptop = !!mediaDevices.laptop?.matches;

        query.isMobile = isMobile; // < mobile
        query.isTablet = !isMobile && isTablet; // mobile <= screen < tablet
        query.isLaptop = !isTablet && isLaptop; // tablet <= screen < laptop
        query.isDesktop = !isLaptop; // >= laptop
    };

    onMounted(() => {
        if (typeof window === 'undefined') return;

        const MOBILE_BREAKPOINT = getCssVariable('--breakpoint-mobile', 640);
        const TABLET_BREAKPOINT = getCssVariable('--breakpoint-tablet', 768);
        const LAPTOP_BREAKPOINT = getCssVariable('--breakpoint-laptop', 1024);

        mediaDevices.mobile = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
        mediaDevices.tablet = window.matchMedia(`(max-width: ${TABLET_BREAKPOINT - 1}px)`);
        mediaDevices.laptop = window.matchMedia(`(max-width: ${LAPTOP_BREAKPOINT - 1}px)`);

        updateMatches();

        Object.values(mediaDevices).forEach((media) => {
            media?.addEventListener('change', updateMatches);
        });
    });

    onUnmounted(() => {
        Object.values(mediaDevices).forEach((media) => {
            media?.removeEventListener('change', updateMatches);
        });
    });

    const state = computed(() => {
        if (query.isMobile) return SidebarState.hidden;
        if (query.isTablet) return SidebarState.force;
        if (query.isLaptop) return SidebarState.collapse;
        return SidebarState.expand;
    });

    return {
        query,
        state,
    };
}
