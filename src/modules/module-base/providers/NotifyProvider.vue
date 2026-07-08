<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { storeToRefs } from 'pinia';

/** utils */
import { cn } from '@module-base/utils/shadcn';

/** stores */
import { useToastStore } from '@module-base/stores/useToastStore';

const toast = useToastStore();
const { show, message, location, duration, color } = storeToRefs(toast);
</script>
<template>
    <v-snackbar
        v-bind="$attrs"
        v-model="show"
        :multi-line="true"
        :location="location"
        :timeout="duration"
        :color="color"
        :class="cn('top-[calc(var(--app-size-height-header)+var(--spacing)*3)]', $attrs.class)"
    >
        <span>{{ $t(message) }}</span>
    </v-snackbar>
    <slot />
</template>
