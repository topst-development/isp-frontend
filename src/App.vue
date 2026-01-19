<template>
  <v-app>
    <v-app-bar prominent>
      <v-app-bar-nav-icon
        variant="text"
        @click="drawer = !drawer"
      ></v-app-bar-nav-icon>

      <v-toolbar-title>ISP Tuning Tool</v-toolbar-title>

      <v-spacer></v-spacer>
      <v-btn color="secondary" @click="openConfirmDefault()">
              Default
      </v-btn>
      <v-btn color="primary" @click="openConfirmSave()">
              Save
      </v-btn>
      <v-btn icon="mdi-dots-vertical"></v-btn>
    </v-app-bar>

    <v-navigation-drawer
      app
      v-model="drawer"
      temporary
      :scrim="false"
      width="500"
    >
      <v-expansion-panels variant="accordion" v-model="panel" multiple>
        <v-expansion-panel v-for="(item, index) in items" :key="index">
          <v-expansion-panel-title>{{ item.title }}</v-expansion-panel-title>
          <v-expansion-panel-text>
            <!-- Subcomponent can go here, using item.value -->
            <component :is="item.value" />
          </v-expansion-panel-text>
        </v-expansion-panel>
      </v-expansion-panels>
    </v-navigation-drawer>

    <v-main app>
      <VideoCanvas />
    </v-main>

    <ConfirmSave
      v-model="confirmSaveVisible"
      message="Do you want to save changes?"
      @confirm="handleConfirmSave"
      @cancel="handleCancelSave"
    />

    <ConfirmDefault
      v-model="confirmDefaultVisible"
      message="<span style='font-size:24px'>Do you want to reset to default settings?</span><br><strong style='color:red'>Warning</strong>: This will erase all previously saved settings. Do you want to continue with the reset?"
      @confirm="handleConfirmDefault"
      @cancel="handleCancelDefault"
    />

    <AppFooter app />
  </v-app>
</template>


<script setup>
import { ref, markRaw, onMounted } from "vue";
import ConfirmSave from "./components/ConfirmSave.vue";
import ConfirmDefault from "./components/ConfirmDefault.vue";
import BCGAction from "./components/Actions/BCGAction";
import BCAction from "./components/Actions/BCAction";
import AEAction from "./components/Actions/AEAction";
import WBAction from "./components/Actions/WBAction";
import SharpnessAction from "./components/Actions/SharpnessAction";
import ContrastAction from "./components/Actions/ContrastAction";
import NRAction from "./components/Actions/NRAction";
import CEAction from "./components/Actions/CEAction";
import { addressStore, touchedRegisters } from "./store.js";
import { CFG } from './config';

onMounted(async () => {
  try {
    await addressStore.forceSync();
    console.log("AddressStore initialized");
  } catch (error) {
    console.error("Failed to initialize AddressStore:", error);
  }
});

const drawer = ref(false);
const confirmSaveVisible = ref(false);
const confirmDefaultVisible = ref(false);

function openConfirmDefault() {
  confirmDefaultVisible.value = true;
}
function openConfirmSave() {
  confirmSaveVisible.value = true;
}

async function handleConfirmSave() {
  confirmSaveVisible.value = false;

  if (touchedRegisters.size === 0) {
    alert("No modified registers to save.");
    return;
  }

  try {
    const lines = [];

    for (const addr of touchedRegisters) {
      const offset = addr - addressStore.state.baseAddress;
      const index = offset / 4;
      const val = addressStore.state.memory[index];

      if (isNaN(val)) continue;

      lines.push(`0x${addr.toString(16)} 0x${val.toString(16)}`);
    }

    const response = await fetch(`/save_isp_dump`, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain"
      },
      body: lines.join("\n")
    });

    if (response.ok) {
      alert("ISP settings have been applied to the board.");
    } else {
      const text = await response.text();
      alert("Save failed: Server response error\n" + text);
    }
  } catch (error) {
    alert("Save failed: Network error");
    console.error(error);
  }
}

async function handleConfirmDefault () {
  confirmDefaultVisible.value = false

  try {
    const resp = await fetch(`/reset_isp_defaults`, {
      method: "POST",
    })

    if (!resp.ok) {
      const text = await resp.text()
      alert("Reset failed: " + text)
      return
    }

    touchedRegisters.clear()

    await addressStore.forceSync()

    alert("ISP settings have been reset to default.")
    window.location.reload();

  } catch (error) {
    alert("Reset failed: Network error")
    console.error(error)
  }
}

function handleCancelSave() {
  confirmSaveVisible.value = false;
}
function handleCancelDefault() {
  confirmDefaultVisible.value = false;
}

const panel = ref([]);
const items = ref([
  {
    title: "Bayer Channel Gain",
    value: markRaw(BCGAction),
  },
  {
    title: "AE (Auto Exposure) Gain",
    value: markRaw(AEAction),
  },
  {
    title: "Bayer Curve Gain",
    value: markRaw(BCAction),
  },
  {
    title: "Contrast",
    value: markRaw(ContrastAction),
  },
  {
    title: "WB (White Balance) Gain",
    value: markRaw(WBAction),
  },
  {
    title: "CE (Color Enhancement)",
    value: markRaw(CEAction),
  },
  {
    title: "NR (Noise Reduction)",
    value: markRaw(NRAction),
  },
  {
    title: "Sharpness Gain",
    value: markRaw(SharpnessAction),
  },
]);
</script>

<style>
.v-switch .v-selection-control {
  min-height: unset !important;
}

.v-selection-control--density-default {
  --v-selection-control-size: unset !important;
}
</style>
