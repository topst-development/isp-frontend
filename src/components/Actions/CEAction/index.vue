<template>
  <div>
    <!-- Dynamic Controls -->
    <div v-for="(item, index) in table" :key="index">
      <div v-if="item.isSwitch">
        <v-divider class="mb-4"></v-divider>
        <SwitchControl
          :label="item.Label"
          :valueRegister="item.Address"
          :valueOffset="item.Offset"
        />
      </div>
      <ValueSignControl
        v-else
        :label="item.Label"
        captionLabel="Computed Gain"
        switchLabel="Sign"
        :signRegister="item.Address"
        :signBit="item.SignBit"
        :valueRegister="item.Address"
        :valueOffset="item.Offset"
        :valueSize="8"
        :valueScale="64"
        :showComputed="true"
      />
    </div>
  </div>
</template>

<script setup>
import SwitchControl from "@/components/Actions/SwitchControl";
import ValueSignControl from "@/components/Actions/ValueSignControl";

const table = [
  {
    Label: "Saturation On/Off",
    Address: 0x2700,
    Offset: 17,
    isSwitch: true,
  },
  {
    Label: "R",
    Address: 0x2700,
    Offset: 0,
    SignBit: 8,
  },
  {
    Label: "G",
    Address: 0x2704,
    Offset: 16,
    SignBit: 24,
  },
  {
    Label: "B",
    Address: 0x2704,
    Offset: 0,
    SignBit: 8,
  },
  {
    Label: "Y",
    Address: 0x2708,
    Offset: 16,
    SignBit: 24,
  },
  {
    Label: "C",
    Address: 0x2708,
    Offset: 0,
    SignBit: 8,
  },
  {
    Label: "M",
    Address: 0x270C,
    Offset: 16,
    SignBit: 24,
  },
  {
    Label: "Hue On/Off",
    Address: 0x2700,
    Offset: 18,
    isSwitch: true,
  },
  {
    Label: "R",
    Address: 0x270C,
    Offset: 0,
    SignBit: 8,
  },
  {
    Label: "G",
    Address: 0x2710,
    Offset: 16,
    SignBit: 8,
  },
  {
    Label: "B",
    Address: 0x2710,
    Offset: 0,
    SignBit: 8,
  },
  {
    Label: "Y",
    Address: 0x2714,
    Offset: 16,
    SignBit: 24,
  },
  {
    Label: "C",
    Address: 0x2714,
    Offset: 0,
    SignBit: 8,
  },
  {
    Label: "M",
    Address: 0x2718,
    Offset: 16,
    SignBit: 24,
  },
  {
    Label: "Luminance On/Off",
    Address: 0x2700,
    Offset: 19,
    isSwitch: true,
  },
  {
    Label: "R",
    Address: 0x2718,
    Offset: 0,
    SignBit: 8,
  },
  {
    Label: "G",
    Address: 0x271C,
    Offset: 16,
    SignBit: 24,
  },
  {
    Label: "B",
    Address: 0x271C,
    Offset: 0,
    SignBit: 8,
  },
  {
    Label: "Y",
    Address: 0x2720,
    Offset: 16,
    SignBit: 24,
  },
  {
    Label: "C",
    Address: 0x2720,
    Offset: 0,
    SignBit: 8,
  },
  {
    Label: "M",
    Address: 0x2724,
    Offset: 16,
    SignBit: 24,
  },
];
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
