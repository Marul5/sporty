<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps(['options', 'optionLabel', 'optionValue'])
const emits = defineEmits(['selectOption'])
const open = ref(false)
const selected = ref()

const getSelected = computed(() => {
  if (selected.value) {
    return props.optionLabel ? selected.value[props.optionLabel] : selected
  }

  return 'Choose'
})

const selectOption = (option: any) => {
  emits('selectOption', option)
  selected.value = option
  open.value = false
}
</script>
<template>
  <div :class="[{ 'dropdown-hover': !open }, 'dropdown']">
    <div @click="open = !open" class="selected">
      {{ getSelected }}
    </div>
    <div v-if="open" class="options">
      <div
        v-for="option in options"
        :key="optionLabel ? option[optionLabel] : option"
        class="option"
        @click="() => selectOption(option)"
      >
        {{ optionLabel ? option[optionLabel] : option }}
      </div>
    </div>
  </div>
</template>
<style lang="css" scoped>
.dropdown {
  display: flex;
  position: relative;
  border: 1px solid lightcoral;
  width: 100%;
  border-radius: 5px;
  text-align: center;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-direction: column;
  padding: 15px 0px 15px 0px;
}
.dropdown-hover:hover {
  background: red;
}

.selected {
  width: 100%;
}

.options {
  width: 100%;
  background: white;
  position: absolute;
  top: 46px;
  border: 1px solid lightcoral;
  border-radius: 0px 0px 5px 5px;
  border-top: none;
}

.option:hover {
  width: 100%;
  background: lightcoral;
}
</style>
