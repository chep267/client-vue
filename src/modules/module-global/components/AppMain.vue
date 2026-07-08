<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { defineAsyncComponent } from 'vue';

/** lazy components */
const AppSiderMini = defineAsyncComponent(() => import('@module-global/components/AppSidebar/AppSiderMini.vue'));

// const containerStyle = computed(() => {
//     const appBarMiniHeight = siderState.value === AppSiderState.hidden ? AppScreenSize.AppBarMiniHeight : 0;
//     return {
//         height: `calc(100% - ${isAuthentication.value ? appBarMiniHeight : 0}px)`,
//     };
// });
</script>

<template>
    <v-main>
        <AppSiderMini />
        <v-container :fluid="true">
            <router-view />
        </v-container>
    </v-main>
</template>
