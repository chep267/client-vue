<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { mdiChevronTripleLeft, mdiChevronTripleRight } from '@mdi/js';

defineOptions({ name: 'SidebarTrigger', inheritAttrs: true });
defineProps<{
    disabled?: boolean;
    open?: boolean;
}>();
defineEmits<{
    (e: 'on-click'): void;
}>();
</script>

<template>
    <v-btn
        v-bind="$attrs"
        aria-label="sidebar-trigger"
        class="hover:*:text-main h-10 w-full min-w-0 rounded-none shadow-none"
        :disabled="disabled"
        @click.stop="$emit('on-click')"
    >
        <v-icon
            :icon="open ? mdiChevronTripleLeft : mdiChevronTripleRight"
            :color="disabled ? 'disabled' : ''"
            size="24"
        />
    </v-btn>
</template>
