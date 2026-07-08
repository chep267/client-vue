<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { watchEffect } from 'vue';
import { useTheme } from 'vuetify';

/** constants */
import { AppTheme } from '@module-base/constants/config';

const theme = useTheme();

watchEffect(() => {
    const value = theme.global.current.value.dark ? AppTheme.dark : AppTheme.light;
    const root = window.document.documentElement;
    root.classList.remove(...Object.values(AppTheme));
    root.classList.add(value);
    root.setAttribute('data-theme', value);
});
</script>

<template>
    <v-theme-provider>
        <slot />
    </v-theme-provider>
</template>
