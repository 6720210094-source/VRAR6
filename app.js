const scene = document.querySelector('a-scene');
const catTarget = document.querySelector('#cat-target');
const itemTarget = document.querySelector('#item-target');
const sceneTarget = document.querySelector('#scene-target');

const catMotion = document.querySelector('#cat-motion');
const powerRing = document.querySelector('#power-ring');
const catFish = document.querySelector('#cat-fish');
const catForest = document.querySelector('#cat-forest');

const catStatus = document.querySelector('#cat-status');
const itemStatus = document.querySelector('#item-status');
const sceneStatus = document.querySelector('#scene-status');
const message = document.querySelector('#message');

// เก็บสถานะการมองเห็นการ์ดทั้ง 3 ใบ
const state = {
  catSeen: false,
  itemSeen: false,
  sceneSeen: false
};

// เงื่อนไขแมวได้พลัง (เห็นแมว + เห็นการ์ดปลา)
function shouldPowerCat() {
  return state.catSeen && state.itemSeen;
}

// เงื่อนไขแมวอยู่ในดงป่า (เห็นแมว + เห็นการ์ดฉากป่า)
function shouldShowForest() {
  return state.catSeen && state.sceneSeen;
}

function render() {
  const powered = shouldPowerCat();
  const inForest = shouldShowForest();
  const eatingInForest = state.catSeen && state.itemSeen && state.sceneSeen;

  // อัปเดตข้อความสถานะด้านบนสุด
  catStatus.textContent = state.catSeen ? 'พบแล้ว' : 'ยังไม่พบ';
  itemStatus.textContent = state.itemSeen ? 'พบแล้ว' : 'ยังไม่พบ';
  sceneStatus.textContent = state.sceneSeen ? 'พบแล้ว' : 'ยังไม่พบ';

  // แสดง/ซ่อน วงแหวนพลัง และ ปลาตรงหน้าแมว
  powerRing.setAttribute('visible', powered);
  catFish.setAttribute('visible', powered);

  // แสดง/ซ่อน ฉากดงป่ารอบตัวแมว
  catForest.setAttribute('visible', inForest);

  // ท่าทางขยับตัวของแมว
  if (eatingInForest) {
    // กินปลาในดงป่า: แมวกระโดดดีใจเร็วขึ้นและสูงขึ้น
    catMotion.setAttribute('animation__power', {
      property: 'position', from: '0 0 0', to: '0 0.16 0',
      dur: 300, dir: 'alternate', loop: true, easing: 'easeInOutSine'
    });
  } else if (powered) {
    // เจอปลาอย่างเดียว: แมวลอยขึ้นลงปกติ
    catMotion.setAttribute('animation__power', {
      property: 'position', from: '0 0 0', to: '0 0.12 0',
      dur: 420, dir: 'alternate', loop: true, easing: 'easeInOutSine'
    });
  } else {
    // ไม่มีปลา: หยุดลอยและกลับตำแหน่งเดิม
    catMotion.removeAttribute('animation__power');
    catMotion.setAttribute('position', '0 0 0');
  }

  // อัปเดตข้อความแจ้งเตือนตามสถานะทั้ง 3 การ์ด
  message.classList.toggle('powered', powered || eatingInForest);

  if (eatingInForest) {
    message.textContent = 'แมวกินปลาอยู่ในดงป่าอย่างมีความสุข! 🐟🌲';
  } else if (powered) {
    message.textContent = 'แมวได้พลังกินปลาแล้ว! · ลองส่องการ์ดดงป่าเพิ่ม';
  } else if (inForest) {
    message.textContent = 'แมวเข้ามาอยู่ในดงป่าแล้ว! · ขยับการ์ดปลาเข้ากล้อง';
  } else if (state.catSeen) {
    message.textContent = 'แมวรอไอเท็ม · ขยับการ์ดปลาหรือดงป่าเข้ากล้อง';
  } else if (state.itemSeen && state.sceneSeen) {
    message.textContent = 'พบปลาและดงป่าแล้ว · ขยับการ์ดแมวเข้ากล้อง';
  } else if (state.itemSeen) {
    message.textContent = 'พบการ์ดปลา · ขยับการ์ดแมวเข้ากล้อง';
  } else if (state.sceneSeen) {
    message.textContent = 'พบการ์ดดงป่า · ขยับการ์ดแมวเข้ากล้อง';
  } else {
    message.textContent = 'ส่องการ์ดแมว การ์ดปลา หรือการ์ดดงป่า';
  }
}

// ฟังก์ชันติดตามการเข้า-ออกเฟรมของแต่ละการ์ด
function watchTarget(target, key) {
  target.addEventListener('targetFound', () => {
    state[key] = true;
    render();
  });
  target.addEventListener('targetLost', () => {
    state[key] = false;
    render();
  });
}

watchTarget(catTarget, 'catSeen');
watchTarget(itemTarget, 'itemSeen');
watchTarget(sceneTarget, 'sceneSeen');
scene.addEventListener('arReady', render);