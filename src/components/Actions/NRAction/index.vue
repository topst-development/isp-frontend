<template>
  <div>
    <div class="top-controls">
      <div class="switch-group">
        <SwitchControl
          label="Y NR filter #1 On/Off"
          :valueRegister="0x2070"
          :valueOffset="0"
        />
      </div>
      <ValueControl
        label="DR"
        :valueRegister="0x2070"
        :valueOffset="24"
        :valueSize="8"
        :noComputed="true"
      />
      <ValueControl
        label="Thr"
        :valueRegister="0x2070"
        :valueOffset="16"
        :valueSize="8"
        :noComputed="true"
      />
    </div>
  </div>
</template>

<script setup>
import ValueControl from "@/components/Actions/ValueControl";
import SwitchControl from "@/components/Actions/SwitchControl";
</script>

<style scoped>
.top-controls {
  display: flex;
  flex-direction: column;
}

.switch-group {
  display: flex;
  align-items: center;
}
</style>
