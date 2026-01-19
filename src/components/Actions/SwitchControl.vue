<template>
  <v-switch
    :label="props.label"
    color="primary"
    v-model="isEnabled"
    @change="toggleValue"
    :density="isCompact ? 'compact' : 'default'"
    :hide-details="isCompact"
  />
</template>

<script setup>
import { ref } from "vue";
import { addressStore } from "@/store";

const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  valueRegister: {
    type: Number,
    required: true,
  },
  valueOffset: {
    type: Number,
    required: true,
  },
  isCompact: {
    type: Boolean,
    required: false,
    default: false,
  },
});

const value = ref(addressStore.readFromAddress(props.valueRegister));
const mask = 1 << props.valueOffset;
const isEnabled = ref((value.value & mask) !== 0);

const toggleValue = async () => {
  value.value ^= mask;
  await addressStore.writeToAddress(props.valueRegister, mask, value.value);
};
</script>
