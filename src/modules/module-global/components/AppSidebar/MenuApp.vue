<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

/** libs */
import { ref, watchEffect } from 'vue';
import { useRouter, useRoute } from 'vue-router';

/** constants */
import { GlobalRouterPath } from '@module-global/constants/path';
import { SidebarItems } from '@module-global/constants/SidebarItems';

defineProps<{
    open?: boolean;
}>();

const route = useRoute();
const { push } = useRouter();

const tabs = ref<string[]>([GlobalRouterPath.default]);

watchEffect(() => {
    tabs.value = [SidebarItems.find(({ path }) => route.path.startsWith(path))?.path || GlobalRouterPath.default];
});
</script>

<template>
    <v-list v-model:selected="tabs">
        <v-tooltip
            v-for="app in SidebarItems"
            :key="app.path"
            :aria-label="app.name"
            :text="$t(app.name)"
            :disabled="open"
        >
            <template #activator="{ props }">
                <v-list-item
                    v-bind="props"
                    :value="app.path"
                    :prepend-icon="app.icon"
                    :title="$t(app.name)"
                    color="primary"
                    @click.stop="push(app.path)"
                />
            </template>
        </v-tooltip>
    </v-list>
</template>
