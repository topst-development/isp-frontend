<template>
  <ValueControl
    :label="props.label"
    :valueRegister="props.valueRegister"
    :valueOffset="props.valueOffset"
    :valueSize="props.valueSize"
    :valueScale="props.valueScale"
  >
    <template #default="{ valueValue, valueScale }">
      <div class="sign-control">
        {{ props.captionLabel }}
        <span v-if="showComputed">
          : {{ (valueValue / valueScale).toFixed(2) * (isEnabled ? -1 : 1) }}x
        </span>
        <SwitchControl
          v-model="isEnabled"
          :label="props.switchLabel"
          :valueRegister="props.signRegister"
          :valueOffset="props.signBit"
          :isCompact="true"
          class="sign-switch pt-6"
        />
      </div>
    </template>
  </ValueControl>
</template>

<script setup>
import { ref } from "vue";

import ValueControl from "@/components/Actions/ValueControl";
import SwitchControl from "@/components/Actions/SwitchControl";

const props = defineProps({
  label: String,
  captionLabel: String,
  switchLabel: String,
  signRegister: Number,
  signBit: Number,
  valueRegister: Number,
  valueOffset: Number,
  valueSize: Number,
  valueScale: Number,
  showComputed: Boolean,
});

const isEnabled = ref(false);
</script>

<style scoped>
.channel-card {
  margin-bottom: 16px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

.title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sign-control {
  display: flex;
  align-items: flex-end;
}

.sign-switch {
  margin-left: auto;
}
</style>
