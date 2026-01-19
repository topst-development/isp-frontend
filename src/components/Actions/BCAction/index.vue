<template>
  <div>
    <div class="top-controls">
      <div class="switch-group">
        <SwitchControl
          label="Bayer Curve Gain On/Off"
          :valueRegister="0x1800"
          :valueOffset="16"
        />
      </div>
      <ValueControl
        v-for="index in 20"
        :key="index"
        :label="'#' + (index - 1)"
        :valueRegister="0x1800 + Math.floor((index - 1) / 2) * 4"
        :valueOffset="index % 2 === 0 ? 0 : 16"
        :valueSize="10"
        :valueScale="256"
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
