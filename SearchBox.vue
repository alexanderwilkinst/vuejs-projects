<template>
  <input v-model="q" @input="$emit('search', q)" placeholder="Search..." />
</template>
<script>
export default {
  data() { return { q: "" }; }
};
</script>
