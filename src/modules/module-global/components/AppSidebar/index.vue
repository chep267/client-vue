<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { storeToRefs } from 'pinia';

/** hooks */
import { useAuthStore } from '@module-auth/stores/useAuthStore';

/** components */
import Sidebar from '@module-base/components/Sidebar/Sidebar.vue';
import SidebarTrigger from '@module-base/components/Sidebar/SidebarTrigger.vue';
import MenuApp from '@module-global/components/AppSidebar/MenuApp.vue';

const authStore = useAuthStore();
const { isAuthentication } = storeToRefs(authStore);
</script>

<template>
    <sidebar v-if="isAuthentication">
        <template #sidebar-trigger="{ open, disabled, toggle }">
            <sidebar-trigger :open :disabled @on-click="toggle" />
        </template>
        <template #sidebar-content="{ open }">
            <menu-app :disabled-tooltip="open" />
        </template>
    </sidebar>
</template>
