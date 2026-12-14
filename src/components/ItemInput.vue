<script setup>
import { ref } from "vue";

// 入力した文字とtodoかmemoのtypeをApp.vueへemitで通知する

// 親にイベントを伝えるための準備
const emit = defineEmits(["add-item"]);

// 初期値を入力欄:空白、type:todoにする
const text = ref("");
const type = ref("todo");

// 追加ボタン押下時
const handleSubmit = () => {
  // 空白の場合、返却
  if (!text.value.trim()) return;
  emit("add-item", { text: text.value, type: type.value });
  // 空白に戻す
  text.value = "";
};
</script>

<template>
  <div class="input-card">
    <input
      v-model="text"
      @keyup.enter="handleSubmit"
      type="text"
      placeholder="メモやToDoを入力..."
      class="text-input"
    />
    <div class="type-toggle">
      <!-- classの条件:typeがtodoならclassにactiveがつく -->
      <!-- clickイベントでtypeが変更 -->
      <button
        type="button"
        :class="{ active: type === 'todo' }"
        @click="type = 'todo'"
      >
        ToDo
      </button>
      <button
        type="button"
        :class="{ active: type === 'memo' }"
        @click="type = 'memo'"
      >
        メモ
      </button>
    </div>
    <button type="button" @click="handleSubmit" class="add-btn">追加</button>
  </div>
</template>

<style scoped>
.input-card {
  display: flex;
  gap: 8px;
  background: #fff;
  padding: 12px;
  border-radius: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
  margin-bottom: 20px;
}
.text-input {
  flex: 1;
  border: 1px solid #ddd;
  border-radius: 20px;
  padding: 8px 14px;
  font-size: 0.95rem;
  outline: none;
}
.text-input:focus {
  border-color: #4a90e2;
  box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.2);
}
.type-toggle {
  display: flex;
  background: #f0efea;
  border-radius: 20px;
  padding: 2px;
}
.type-toggle button {
  border: none;
  background: transparent;
  padding: 6px 12px;
  border-radius: 18px;
  cursor: pointer;
  font-weight: bold;
  color: #666;
}
.type-toggle button.active {
  background: #fff;
  color: #111;
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.1);
}
.add-btn {
  background: #74d8a7;
  border: none;
  border-radius: 20px;
  padding: 8px 16px;
  font-weight: bold;
  cursor: pointer;
}
</style>
