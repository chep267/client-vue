<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { defineAsyncComponent } from 'vue';

/** lazy components */
const AppHeader = defineAsyncComponent(() => import('@module-global/components/AppHeader/index.vue'));
const AppSidebar = defineAsyncComponent(() => import('@module-global/components/AppSidebar/index.vue'));
const AppMain = defineAsyncComponent(() => import('@module-global/components/AppMain.vue'));
</script>

<template>
    <v-app class="h-screen w-screen">
        <AppHeader />
        <AppSidebar />
        <AppMain />
    </v-app>
</template>
