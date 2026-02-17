<script setup lang="ts">
defineProps({ badge: String })
defineEmits(['closePreview'])
</script>
<template>
  <div class="badge-preview" @click="$emit('closePreview')">
    <div class="badge">
      <img class="badge-img" :src="badge" />
    </div>
  </div>
</template>
<style scoped>
.badge-preview {
  position: absolute;
  width: 100%;
}

.badge {
  display: flex;
  justify-content: center;
}
.close {
  font-size: 24px;
  float: right;
  cursor: pointer;
}
</style>
