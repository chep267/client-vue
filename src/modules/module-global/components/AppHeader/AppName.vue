<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** constants */
import { AppEnv } from '@module-base/constants/env';
</script>

<template>
    <router-link v-once data-slot="app-name" to="/" class="font-bold text-inherit">
        {{ AppEnv.appName }}
    </router-link>
</template>
