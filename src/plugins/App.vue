<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** providers */
import AppProvider from '@module-base/providers/AppProvider.vue';

/** screens */
import MainScreen from '@module-global/screens/MainScreen.vue';
</script>

<template>
    <AppProvider>
        <MainScreen />
    </AppProvider>
</template>
