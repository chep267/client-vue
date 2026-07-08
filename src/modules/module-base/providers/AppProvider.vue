<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** providers */
import NotifyProvider from '@module-base/providers/NotifyProvider.vue';
import ThemeProvider from '@module-base/providers/ThemeProvider.vue';
import LanguageProvider from '@module-base/providers/LanguageProvider.vue';
</script>

<template>
    <LanguageProvider>
        <ThemeProvider>
            <NotifyProvider>
                <slot />
            </NotifyProvider>
        </ThemeProvider>
    </LanguageProvider>
</template>
