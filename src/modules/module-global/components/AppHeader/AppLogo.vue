<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** logo */
import Logo from '@module-base/assets/favicon.svg';
</script>

<template>
    <router-link v-once aria-label="home" to="/" class="leading-none">
        <img
            data-slot="app-logo"
            alt=""
            class="group-has-[a[data-slot=app-name]:hover]:animate-spin hover:animate-spin"
            :src="Logo"
            width="40"
            height="40"
            rel="preload"
            loading="lazy"
        />
    </router-link>
</template>
