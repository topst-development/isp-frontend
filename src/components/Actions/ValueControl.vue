<template>
  <div class="text-caption" v-if="!noComputed">
    <slot :value-value="valueValue" :value-scale="props.valueScale">
      Computed value: {{ (valueValue / props.valueScale).toFixed(2) }}x
    </slot>
  </div>
  <v-slider
    v-model="valueValue"
    :max="valueMax"
    :min="0"
    :step="1"
    hide-details
  >
    <template v-slot:prepend>
      <span style="width: 50px">{{ label }}</span>
    </template>
    <template v-slot:append>
      <v-text-field
        v-model="valueValue"
        density="compact"
        style="width: 90px"
        type="number"
        :max="valueMax"
        :min="0"
        :step="1"
        hide-details
        single-line
      />
    </template>
  </v-slider>
</template>

<script setup>
import { ref, watch } from "vue";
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
    required: false,
    default: 0,
  },
  valueSize: {
    type: Number,
    required: true,
  },
  valueScale: {
    type: Number,
    required: false,
    default: 1,
  },
  noComputed: {
    type: Boolean,
    required: false,
    default: false,
  },
});

const valueMask = (((1 << props.valueSize) - 1) << props.valueOffset) >>> 0;
const valueMax = (1 << props.valueSize) - 1;

const readvalueValue = () => {
  return (
    (addressStore.readFromAddress(props.valueRegister) & valueMask) >>>
    props.valueOffset
  );
};

const valueValue = ref(readvalueValue());

watch(
  () =>
    addressStore.state.memory[
      (props.valueRegister - addressStore.state.baseAddress) / 4
    ],
  () => {
    valueValue.value = readvalueValue();
  }
);

function debounce(func, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func(...args);
    }, delay);
  };
}

const updateAddress = debounce(async (newValue) => {
  const formattedValue = ((newValue << props.valueOffset) & 0xffffffff) >>> 0;

  try {
    await addressStore.writeToAddress(
      props.valueRegister,
      valueMask,
      formattedValue
    );
  } catch (error) {
    console.error("Error updating value register:", error);
  }
}, 10);

watch(valueValue, (newValue) => {
  updateAddress(newValue);
});
</script>
