<template>
  <div>
    <div class="top-controls">
      <div class="switch-group">
        <SwitchControl
          label="AE Gain On/Off"
          :valueRegister="0x1500"
          :valueOffset="16"
        />
      </div>
      <ValueControl
        label="Gain"
        :valueRegister="0x1500"
        :valueOffset="0"
        :valueSize="13"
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
