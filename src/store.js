import { reactive } from "vue";
import { CFG } from "./config";

export const touchedRegisters = new Set();

class AddressStore {
  constructor(baseAddress = 0x1BC80000) {
    if (AddressStore.instance) {
      return AddressStore.instance;
    }

    this.state = reactive({
      baseAddress: baseAddress,
      memory: null,
    });
    this.baseURL = CFG.API_BASE + "/mem";
    this.cacheSize = 0x10000 / 4;

    AddressStore.instance = this;
  }

  async initializeCache() {
    const startAddress = this.state.baseAddress;
    const url = `${this.baseURL}/d/${startAddress.toString(
      16
    )}/${this.cacheSize.toString(16)}`;
    const response = await fetch(url);
    const data = await response.text();
    const lines = data.trim().split("\n");

    this.state.memory = new Uint32Array(this.cacheSize);

    lines.forEach((line, index) => {
      this.state.memory[index] = parseInt(line, 16);
    });

    console.log(
      `Cache initialized: Base Address 0x${startAddress.toString(16)}`
    );
  }

  readFromAddress(offset) {
    const index = offset / 4;
    if (!this.state.memory) {
      throw new Error("Cache not initialized. Call forceSync() first.");
    }
    if (index < 0 || index >= this.state.memory.length) {
      console.warn(`Offset out of range: 0x${offset.toString(16)}`);
      return 0;
    }
    return this.state.memory[index];
  }

  async writeToAddress(offset, mask, value) {
    const index = offset / 4;
    const address = this.state.baseAddress + offset;

    if (!this.state.memory) {
      throw new Error("Cache not initialized. Call forceSync() first.");
    }
    if (index < 0 || index >= this.state.memory.length) {
      console.warn(`Offset out of range: 0x${offset.toString(16)}`);
      return;
    }

    const currentValue = this.state.memory[index];
    const newValue = ((currentValue & ~mask) | (value & mask)) >>> 0;

    this.state.memory[index] = newValue;

    touchedRegisters.add(address);

    const url = `${this.baseURL}/w/${address.toString(16)}/${newValue.toString(
      16
    )}`;
    const response = await fetch(url);
    const result = await response.text();

    if (result.trim() === "ok") {
      console.log(
        `Write: 0x${address.toString(16)} | 0x${newValue.toString(16)}`
      );
    } else {
      console.error(
        `Write failed: 0x${address.toString(16)} | 0x${newValue.toString(16)}`
      );
    }
  }

  async forceSync() {
    await this.initializeCache();
  }

  async forceRead(offset) {
    const index = offset / 4;
    const address = this.state.baseAddress + offset;

    if (!this.state.memory) {
      throw new Error("Cache not initialized. Call forceSync() first.");
    }

    const url = `${this.baseURL}/r/${address.toString(16)}`;
    const response = await fetch(url);
    const data = await response.text();
    const value = parseInt(data.trim(), 16);

    this.state.memory[index] = value;

    console.log(
      `Force read: Address 0x${address.toString(16)}, Value ${value}`
    );
    return value;
  }
}

const addressStore = new AddressStore();
export { addressStore };
