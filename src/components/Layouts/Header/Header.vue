<script setup lang="ts">
import type { Option } from './type';
import type { PropType } from 'vue';
const props = defineProps({
  title: {
    type: String as PropType<Option['title'] | ''>,
    required: true,
  },
  href: {
    type: String as PropType<Option['href'] | ''>,
    required: true,
  },
});
</script>

<template>
  <div class="bg-sky-500 p-5">
    <h1>
      <a :href="props.href">{{ props.title }}</a>
    </h1>
  </div>
</template>
