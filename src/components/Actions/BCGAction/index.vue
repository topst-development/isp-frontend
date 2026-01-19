<template>
  <div>
    <div class="top-controls">
      <div class="switch-group">
        <SwitchControl
          label="Bayer Channel Gain On/Off"
          :valueRegister="0x1300"
          :valueOffset="16"
        />
      </div>
      <div class="switch-group">
        <SwitchControl
          label="Enable Global Offset Control"
          :valueRegister="0x1300"
          :valueOffset="17"
        />
      </div>
    </div>

    <ChannelControl
      label="R"
      :signBit="23"
      :gainRegister="0x1308"
      :gainOffset="0"
      :offsetRegister="0x1308"
      :offsetOffset="16"
    />
    <ChannelControl
      label="Gr"
      :signBit="22"
      :gainRegister="0x130c"
      :gainOffset="0"
      :offsetRegister="0x1304"
      :offsetOffset="16"
    />
    <ChannelControl
      label="Gb"
      :signBit="21"
      :gainRegister="0x1310"
      :gainOffset="16"
      :offsetRegister="0x1304"
      :offsetOffset="0"
    />
    <ChannelControl
      label="B"
      :signBit="20"
      :gainRegister="0x130c"
      :gainOffset="16"
      :offsetRegister="0x1300"
      :offsetOffset="0"
    />
  </div>
</template>

<script setup>
import ChannelControl from './ChannelControl.vue';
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
