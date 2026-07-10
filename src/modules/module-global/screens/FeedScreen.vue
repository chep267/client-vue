<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** components */
import VirtualTable from '@module-base/components/VirtualTable/index.vue';
</script>

<template>
    <virtual-table
        :items="
            Array.from({ length: 9999 }, (_, i) => ({
                id: i + 1,
                name: `user${i + 1}`,
                email: `user${i + 1}@gmail.com`,
                phone: `0900000${String(i + 1).padStart(3, '0')}`,
                address: `${i + 1} Hoang Quoc Viet, Ha Noi, Viet Nam`,
            }))
        "
        :columns="[
            { value: 'id', title: 'ID', sortable: true },
            { value: 'name', title: 'Name', sortable: true },
            { value: 'email', title: 'Email', sortable: true },
            { value: 'phone', title: 'Phone' },
            { value: 'address', title: 'Address' },
        ]"
    />
</template>
