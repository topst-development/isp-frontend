<template>
  <div>
    <div class="top-controls">
      <div class="switch-group">
        <SwitchControl
          label="Total Y Sharpness On/Off"
          :valueRegister="0x20E0"
          :valueOffset="16"
        />
      </div>
      <div class="switch-group">
        <SwitchControl
          label="Filter Selection (Off: line, On: flat)"
          :valueRegister="0x20E0"
          :valueOffset="17"
        />
      </div>

      <ValueControl
        label="Delay"
        :valueRegister="0x20e0"
        :valueOffset="20"
        :valueSize="3"
        :noComputed="true"
      />

      <ValueControl
        label="Detail"
        :valueRegister="0x20e0"
        :valueOffset="24"
        :valueSize="6"
        :noComputed="true"
      />

      <ValueControl
        label="Core 1"
        :valueRegister="0x20e0"
        :valueOffset="0"
        :valueSize="5"
        :noComputed="true"
      />
      <ValueControl
        label="Core 2"
        :valueRegister="0x20e0"
        :valueOffset="8"
        :valueSize="6"
        :noComputed="true"
      />

      <ValueControl
        label="Rate 1"
        :valueRegister="0x20e4"
        :valueOffset="16"
        :valueSize="6"
        :noComputed="true"
      />
      <ValueControl
        label="Rate 2"
        :valueRegister="0x20e4"
        :valueOffset="24"
        :valueSize="6"
        :noComputed="true"
      />
      <ValueControl
        label="# 0"
        :valueRegister="0x20e4"
        :valueOffset="0"
        :valueSize="8"
        :noComputed="true"
      />
      <ValueControl
        label="# 8"
        :valueRegister="0x20e4"
        :valueOffset="8"
        :valueSize="8"
        :noComputed="true"
      />
      <ValueControl
        label="# 16"
        :valueRegister="0x20e8"
        :valueOffset="16"
        :valueSize="8"
        :noComputed="true"
      />
      <ValueControl
        label="# 24"
        :valueRegister="0x20e8"
        :valueOffset="24"
        :valueSize="8"
        :noComputed="true"
      />
      <ValueControl
        label="# 32"
        :valueRegister="0x20e8"
        :valueOffset="0"
        :valueSize="8"
        :noComputed="true"
      />
      <ValueControl
        label="# 40"
        :valueRegister="0x20e8"
        :valueOffset="8"         
        :valueSize="8"
        :noComputed="true"
      />
      <ValueControl
        label="# 48"
        :valueRegister="0x20ec"
        :valueOffset="16"
        :valueSize="8"
        :noComputed="true"
      />
      <ValueControl
        label="# 56"
        :valueRegister="0x20ec"
        :valueOffset="24"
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
