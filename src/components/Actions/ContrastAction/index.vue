<template>
  <div>
    <div class="top-controls">
      <div class="switch-group">
        <SwitchControl
          label="Y Contrast Control On/Off"
          :valueRegister="0x20a8"
          :valueOffset="0"
        />
      </div>
      <ValueSignControl
        label="Offset"
        captionLabel="pre offset sign"
        switchLabel="Sign"
        :signRegister="0x20a8"
        :signBit="16"
        :valueRegister="0x20a8"
        :valueOffset="24"
        :valueSize="8"
        :valueScale="1"
        :showComputed="false"
      />
      <ValueControl
        label="Ax1"
        :valueRegister="0x20ac"
        :valueOffset="0"
        :valueSize="8"
        :noComputed="true"
      />
      <ValueControl
        label="Ax2"
        :valueRegister="0x20ac"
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
