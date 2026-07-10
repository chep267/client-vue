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
</script>

<template>
    <v-main>
        <app-sider-mini />
        <v-container class="h-(--app-size-height-screen) w-dvw" :fluid="true">
            <router-view />
        </v-container>
    </v-main>
</template>
