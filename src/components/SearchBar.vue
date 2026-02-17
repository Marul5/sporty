<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits(['search'])
const inputRef = ref('')
const search = (value?: string) => {
  emit('search', value)
}
</script>
<template>
  <div class="search-bar" @click="inputRef.focus()">
    <input
      ref="inputRef"
      class="input"
      @input="({ target }) => search(target?.value)"
      placeholder="search"
    />
  </div>
</template>
<style scoped>
.search-bar {
  display: flex;
  width: 100%;
  padding-top: 30px;
  border-bottom: 1px solid lightcoral;
}

.input {
  width: 100%;
  border: none;
  font-size: 14px;
  text-align: center;
  background-color: transparent;
}

.input:focus {
  outline: none;
}
</style>
