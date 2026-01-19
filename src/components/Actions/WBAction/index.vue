<template>
  <div>
    <div class="top-controls">
      <div class="switch-group">
        <SwitchControl
          label="WB Gain On/Off"
          :valueRegister="0x1400"
          :valueOffset="16"
        />
      </div>
      <ValueControl
        label="R"
        :valueRegister="0x1400"
        :valueOffset="0"
        :valueSize="10"
        :valueScale="256"
      />
      <ValueControl
        label="G"
        :valueRegister="0x1404"
        :valueOffset="16"
        :valueSize="10"
        :valueScale="256"
      />
      <ValueControl
        label="B"
        :valueRegister="0x1404"
        :valueOffset="0"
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
