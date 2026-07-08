<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** utils */
import { cn } from '@module-base/utils/shadcn';

/** components */
import AppLogo from '@module-global/components/AppHeader/AppLogo.vue';
import AppName from '@module-global/components/AppHeader/AppName.vue';
import AppTimer from '@module-global/components/AppHeader/AppTimer.vue';
import ButtonSetting from '@module-global/components/AppHeader/ButtonSetting/index.vue';
import ButtonDev from '@module-global/components/AppHeader/ButtonDev.vue';
</script>

<template>
    <v-app-bar :class="cn('group', 'h-(--app-size-height-header)', 'text-main', 'dark:text-white')">
        <template #prepend>
            <AppLogo />
        </template>
        <v-app-bar-title class="ms-2">
            <AppName />
            <AppTimer class="max-tablet:invisible" />
        </v-app-bar-title>
        <template #append>
            <ButtonDev />
            <ButtonSetting />
        </template>
    </v-app-bar>
</template>

<style scoped lang="scss">
:deep(.v-toolbar__prepend) {
    margin-inline: calc(var(--spacing) * 3) auto;
}
:deep(.v-toolbar-title__placeholder) {
    display: flex;
    align-items: center;
    gap: calc(var(--spacing) * 10);
}
</style>
