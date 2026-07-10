<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';

/** constants */
import { SidebarItems } from '@module-global/constants/SidebarItems';

/** utils */
import { cn } from '@module-base/utils/shadcn';

/** hooks */
import { useAuthStore } from '@module-auth/stores/useAuthStore';

const route = useRoute();
const authStore = useAuthStore();
const { isAuthentication } = storeToRefs(authStore);

const tab = computed(() => {
    return SidebarItems.find(({ path }) => route.path.startsWith(path))?.path ?? '';
});
</script>

<template>
    <v-card
        v-if="isAuthentication"
        :class="
            cn(
                'sticky top-(--app-size-height-header) h-(--app-size-height-sidebar-mini)',
                'z-(--z-index-header) overscroll-contain rounded-none',
                'mobile:hidden'
            )
        "
    >
        <v-tabs :model-value="tab" slider-color="primary" align-tabs="center" show-arrows center-active grow>
            <v-tab v-for="app in SidebarItems" :key="app.path" :aria-label="app.path" :to="app.path" :value="app.path">
                <v-icon :icon="app.icon" :color="tab === app.path ? 'primary' : undefined" size="24" />
            </v-tab>
        </v-tabs>
    </v-card>
</template>
