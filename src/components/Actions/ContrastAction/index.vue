<template>
  <div>
    <div class="top-controls">
      <div class="switch-group">
        <SwitchControl
          label="Y Contrast Control On/Off"
          :valueRegister="0x20a8"
          :valueOffset="16"
        />
      </div>
      <ValueControl
        label="offset"
        :valueRegister="0x20ac"
        :valueOffset="16"
        :valueSize="8"
        :noComputed="true"
      />
      <ValueControl
        label="thr"
        :valueRegister="0x20ac"
        :valueOffset="24"
        :valueSize="8"
        :noComputed="true"
      />
      <ValueControl
        label="Ax1"
        :valueRegister="0x20a8"
        :valueOffset="0"
        :valueSize="8"
        :noComputed="true"
      />
      <ValueControl
        label="Ax2"
        :valueRegister="0x20a8"
        :valueOffset="8"
        :valueSize="8"
        :noComputed="true"
      />
    </div>
  </div>
</template>

<script setup>
import ValueControl from "@/components/Actions/ValueControl";
import SwitchControl from "@/components/Actions/SwitchControl";
import ValueSignControl from "@/components/Actions/ValueSignControl";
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

.sign-control {
  display: flex;
  align-items: flex-end;
}

.sign-switch {
  margin-left: auto;
}
</style>
