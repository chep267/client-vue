<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { mdiBell } from '@mdi/js';

/** hooks */
import { useToastStore } from '@module-base/stores/useToastStore';

const toast = useToastStore();
</script>

<template>
    <v-btn
        aria-label="tooltip-developer"
        variant="text"
        class="size-10 text-inherit **:[i]:size-5"
        :icon="mdiBell"
        @click.stop="toast.warning()"
    />
</template>
