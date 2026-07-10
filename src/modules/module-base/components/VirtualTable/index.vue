<script setup lang="ts" generic="Data = unknown">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { VDataTableVirtual } from 'vuetify/components/VDataTable';

/** utils */
import { cn } from '@module-base/utils/shadcn';

/** types */
import type { VirtualTableProps, InputElement } from '@module-base/types/component';

defineOptions({ name: 'VirtualTable', inheritAttrs: true });
defineProps<VirtualTableProps<Data>>();
defineEmits<{
    (e: 'update:ref', elem: InputElement): void;
    (e: 'update:model-value', value: string): void;
}>();
</script>

<template>
    <v-data-table-virtual
        :class="
            cn('*:[div]:scrollbar-custom *:[div]:scrollbar-thin', 'h-full w-full overflow-hidden rounded-sm py-0.5')
        "
        :headers="columns"
        :items="items"
        item-key="dataKey"
        item-value="dataKey"
        fixed-header
    />
</template>
