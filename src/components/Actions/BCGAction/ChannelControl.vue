<template>
  <ValueSignControl
    :label="props.label"
    captionLabel="Computed Gain"
    switchLabel="Sign"
    :signRegister="0x1300"
    :signBit="props.signBit"
    :valueRegister="props.gainRegister"
    :valueOffset="props.gainOffset"
    :valueSize="8"
    :valueScale="64"
    :showComputed="true"
  />
  <ValueControl
    label="Offset"
    :valueRegister="props.offsetRegister"
    :valueOffset="props.offsetOffset"
    :valueSize="10"
    :noComputed="true"
  />
</template>

<script setup>
import { ref } from "vue";

import ValueControl from "@/components/Actions/ValueControl";
import ValueSignControl from "@/components/Actions/ValueSignControl";

const props = defineProps({
  label: String,
  signBit: Number,
  gainRegister: Number,
  gainOffset: Number,
  offsetRegister: Number,
  offsetOffset: Number,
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

.gain-sign-control {
  display: flex;
  align-items: flex-end;
}

.gain-sign-switch {
  margin-left: auto;
}
</style>
