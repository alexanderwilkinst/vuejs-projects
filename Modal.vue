<template>
  <div v-if="open" class="overlay" @click="$emit('close')">
    <div class="modal" @click.stop>
      <slot />
    </div>
  </div>
</template>
<script>
export default { props: { open: Boolean }, emits: ["close"] };
</script>
