<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { ref, watchEffect } from 'vue';

/** constants */
import { SidebarState } from '@module-base/constants/status';

/** hooks */
import { useSidebar } from '@module-base/hooks/useSidebar';

defineOptions({ name: 'SidebarContainer', inheritAttrs: true });

const { query, state } = useSidebar();
const currentState = ref(state.value);

watchEffect(() => {
    currentState.value = state.value;
});
</script>

<template>
    <v-navigation-drawer
        :rail="currentState === SidebarState.force || currentState === SidebarState.collapse"
        :permanent="currentState !== SidebarState.hidden"
    >
        <slot
            name="sidebar-trigger"
            :open="currentState === SidebarState.expand"
            :disabled="query.isTablet || query.isMobile"
            :toggle="
                () => {
                    currentState = currentState === SidebarState.expand ? SidebarState.collapse : SidebarState.expand;
                }
            "
        />
        <v-divider v-if="$slots['sidebar-trigger']" v-once />
        <slot name="sidebar-content" :open="currentState === SidebarState.expand" />
    </v-navigation-drawer>
</template>
