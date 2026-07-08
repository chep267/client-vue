<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { computed } from 'vue';
import { useTheme } from 'vuetify';

/** constants */
import { AppTheme } from '@module-base/constants/config';
import { optionsLight, optionsDark } from '@module-base/constants/option';

const theme = useTheme();

const isDarkTheme = computed(() => theme.global.name.value === AppTheme.dark);
</script>

<template>
    <vue-particles v-if="isDarkTheme" id="ts-particles-dark" :options="optionsDark" />
    <vue-particles v-else id="ts-particles-light" :options="optionsLight" />
</template>
