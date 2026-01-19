<template>
  <v-container fluid style="height: calc(100vh - 128px); overflow: hidden">
    <v-row>
      <v-col class="text-center">
        <canvas
          ref="cameraCanvas"
          @mousedown="startDragging"
          @mousemove="dragImage"
          @mouseup="stopDragging"
          @wheel="zoomImage"
        ></canvas>
        <img
          ref="hiddenImage"
          :src="streamUrl"
          style="display: none"
          @load="centerImage"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { CFG } from "@/config";

const cameraCanvas = ref(null);
const hiddenImage = ref(null);
const context = ref(null);
const dragging = ref(false);
const dragStart = ref({ x: 0, y: 0 });
const offset = ref({ x: 0, y: 0 });
const zoom = ref(1);
const streamUrl = CFG.API_BASE + "/video";
let animationFrameId;

// Canvas 설정 및 이미지 스트리밍 시작
onMounted(() => {
  context.value = cameraCanvas.value.getContext("2d");
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  startImageStream();
});

// 이미지 스트림 종료
onUnmounted(() => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
  window.removeEventListener("resize", resizeCanvas);
});

// Canvas 크기 조정 시 캔버스 크기만 조정하고, 이미지의 스케일은 고정
const resizeCanvas = () => {
  const canvas = cameraCanvas.value;
  canvas.width = window.innerWidth / 2;
  canvas.height = window.innerHeight / 2;
  drawCheckerboardBackground();
};

// 이미지 스트림을 설정하여 반복적으로 캔버스에 그리기
const startImageStream = () => {
  const img = hiddenImage.value;
  if (img.complete) {
    drawImage(img);
  }

  animationFrameId = requestAnimationFrame(startImageStream);
};

// 캔버스에 이미지 그리기
const drawImage = (img) => {
  const canvas = cameraCanvas.value;
  const width = img.naturalWidth * zoom.value;
  const height = img.naturalHeight * zoom.value;
  const x = offset.value.x;
  const y = offset.value.y;

  context.value.clearRect(0, 0, canvas.width, canvas.height);
  drawCheckerboardBackground();
  context.value.drawImage(img, x, y, width, height);
};

// 배경에 흰색과 회색의 격자무늬 그리기
const drawCheckerboardBackground = () => {
  const canvas = cameraCanvas.value;
  const ctx = context.value;
  const size = 4;
  for (let y = 0; y < canvas.height; y += size) {
    for (let x = 0; x < canvas.width; x += size) {
      ctx.fillStyle = (x / size + y / size) % 2 === 0 ? "#ffffff" : "#cccccc";
      ctx.fillRect(x, y, size, size);
    }
  }
};

// 이미지 중앙 배치
const centerImage = () => {
  const img = hiddenImage.value;
  if (img.complete) {
    const canvas = cameraCanvas.value;
    const width = img.naturalWidth * zoom.value;
    const height = img.naturalHeight * zoom.value;
    offset.value = {
      x: (canvas.width - width) / 2,
      y: (canvas.height - height) / 2,
    };
  }
};

// 마우스 드래그 시작
const startDragging = (e) => {
  dragging.value = true;
  // 드래그 시작 시 마우스의 절대 위치와 현재 오프셋 저장
  dragStart.value = {
    x: e.clientX,
    y: e.clientY,
    offsetX: offset.value.x,
    offsetY: offset.value.y,
  };
};

// 이미지 드래그
const dragImage = (e) => {
  if (dragging.value) {
    // 드래그 시작 지점과 현재 지점 간의 차이 계산 (줌 고려하지 않음)
    const deltaX = (e.clientX - dragStart.value.x) / zoom.value;
    const deltaY = (e.clientY - dragStart.value.y) / zoom.value;

    // 새로운 오프셋 계산 (줌 비율을 고려하여 이동량 적용)
    offset.value = {
      x: dragStart.value.offsetX + deltaX,
      y: dragStart.value.offsetY + deltaY,
    };
  }
};

// 드래그 멈춤
const stopDragging = () => {
  dragging.value = false;
};

// 이미지 줌인/줌아웃
const zoomImage = (e) => {
  e.preventDefault();
  const zoomIntensity = 0.05; // 줌 반응 속도를 줄이기 위해 값을 더 작게 조정
  const mouseX = e.clientX - cameraCanvas.value.getBoundingClientRect().left;
  const mouseY = e.clientY - cameraCanvas.value.getBoundingClientRect().top;

  const newZoom = zoom.value + (e.deltaY < 0 ? zoomIntensity : -zoomIntensity);
  const clampedZoom = Math.min(Math.max(0.5, newZoom), 3); // 줌 범위 제한

  // 줌 변화량 계산
  const zoomFactor = clampedZoom / zoom.value;

  // 마우스 위치 기준으로 오프셋 변경
  offset.value = {
    x: mouseX - (mouseX - offset.value.x) * zoomFactor,
    y: mouseY - (mouseY - offset.value.y) * zoomFactor,
  };

  zoom.value = clampedZoom;
};
</script>

<style scoped>
canvas {
  border: 1px solid black;
  cursor: grab;
  width: 100%;
  height: 100%;
  display: block;
  margin: 0 auto;
}
</style>
