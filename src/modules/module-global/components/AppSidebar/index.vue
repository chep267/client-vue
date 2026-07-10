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
import SidebarContainer from '@module-base/components/Sidebar/index.vue';
import SidebarTrigger from '@module-base/components/Sidebar/SidebarTrigger.vue';
import MenuApp from '@module-global/components/AppSidebar/MenuApp.vue';

const authStore = useAuthStore();
const { isAuthentication } = storeToRefs(authStore);
</script>

<template>
    <sidebar-container v-if="isAuthentication">
        <template #sidebar-trigger="{ attrs, props, emits }">
            <sidebar-trigger v-bind.attr="attrs" v-bind.prop="props" v-on="emits" />
        </template>
        <template #sidebar-content="{ attrs, props }">
            <menu-app v-bind.attr="attrs" v-bind.prop="props" />
        </template>
    </sidebar-container>
</template>
