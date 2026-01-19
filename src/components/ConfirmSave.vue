<!-- src/components/ConfirmSave.vue -->
<template>
  <div v-if="modelValue" class="Save-overlay">
    <div class="Save-box">
      <p style="color: black; font-size: 16px; background: white">{{ message }}</p>
      <button @click="$emit('confirm')">Yes</button>
      <button @click="$emit('cancel')">No</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ConfirmSave',
  props: {
    modelValue: {
      type: Boolean,
      required: true
    },
    message: {
      type: String,
      default: 'Do you want to save changes?'
    }
  }
}
</script>

<style scoped>
.Save-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
}
.Save-box {
  background: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}
button {
  margin: 0 10px;
  padding: 8px 16px;
  background-color: #1976d2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  background-color: #1565c0;
}
</style>
