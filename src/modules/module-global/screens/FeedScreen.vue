<script setup lang="ts">
/**
 *
 * @author dongntd267@gmail.com
 *
 */

import { onMounted, ref } from 'vue';
import { delay } from '@module-base/utils/delay';
import { ApiService } from '@module-base/services/api';

const text = ref('fetching...');
const callApi = () => new ApiService().get({ url: '/test/app/feed' });

onMounted(async () => {
    const [res]: any = await Promise.all([callApi(), delay(1000)]);
    text.value = res.data.message;
});
</script>

<template>
    <div class="h-375">
        {{ text }}
    </div>
</template>
