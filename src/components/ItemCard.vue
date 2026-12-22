<script setup>
// リアクティブなデータをもとに値を計算
import { ref, computed } from "vue";

// todoとメモのUI、放置している日数によって背景色を切り替える

// App.vueからデータを受け取る
const props = defineProps({
  item: Object,
});

// 親にイベントを伝えるための準備
const emit = defineEmits([
  "toggle-done",
  "convert-todo",
  "edit-item",
  "delete-item",
]);

// 編集モードかどうかを確認
const isEditing = ref(false);
// 編集後のテキスト
const editText = ref("");

// 編集開始イベント（文字クリック時）
const startEdit = () => {
  editText.value = props.item.text;
  isEditing.value = true;
};

// 編集後のイベント
const finishEdit = () => {
  if (editText.value.trim() && editText.value !== props.item.text) {
    emit("edit-item", { id: props.item.id, newText: editText.value });
  }
  isEditing.value = false;
};

// 経過日数を計算
const diffDays = computed(() => {
  const d = new Date();
  const todayStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = new Date(todayStr);
  const created = new Date(props.item.createdAt); // 登録日

  return Math.floor((today - created) / (1000 * 60 * 60 * 24)); // JavaScript では日付の引き算結果がミリ秒で計算される
});

// 経過日数に応じた背景色クラスを返却
const statusClass = computed(() => {
  if (diffDays.value >= 3) return "card-danger"; // 3日以上放置（赤表示）
  if (diffDays.value >= 1) return "card-warning"; // 1～2日放置（黄色表示）

  return "card-fresh"; // 今日追加したもの(0日、白表示)
});

// 経過日数の文言を返却
const badgeText = computed(() => {
  if (diffDays.value >= 3) return `${diffDays.value}日持ち越し`;
  if (diffDays.value >= 1) return `昨日から持ち越し`;
  return "今日追加";
});
// 経過日数バッジを返却
const badgeIcon = computed(() => {
  if (diffDays.value >= 3) return "fa-solid fa-fire icon-danger";
  if (diffDays.value >= 1)
    return "fa-solid fa-triangle-exclamation icon-warning";
  return "fa-solid fa-circle-plus icon-fresh";
});
</script>

<template>
  <div
    class="item-card"
    :class="[item.type === 'todo' ? 'todo-card' : 'memo-card', statusClass]"
  >
    <!-- 左側：ToDoならチェックボックス、メモならピンアイコン -->
    <div class="card-left">
      <input
        v-if="item.type === 'todo'"
        type="checkbox"
        :checked="item.isDone"
        @change="emit('toggle-done', item.id)"
        class="checkbox"
      />
      <span v-else class="pin-icon"
        ><i class="fa-solid fa-pen-to-square"></i
      ></span>

      <!-- ★ 編集中なら入力欄、普段は文字を表示 （自分用メモ：blurはフォークリフトが外れた時） -->
      <input
        v-if="isEditing"
        v-model="editText"
        @keyup.enter="finishEdit"
        @blur="finishEdit"
        type="text"
        class="edit-input"
      />
      <span
        v-else
        @click="startEdit"
        class="item-text"
        title="クリックして編集"
        >{{ item.text }}</span
      >
    </div>

    <!-- 右側：ToDoなら日数バッジ、メモならToDo化ボタン -->
    <div class="card-right">
      <span v-if="item.type === 'todo'" class="status-badge">
        <i :class="badgeIcon"></i> {{ badgeText }}</span
      >
      <button
        v-else
        type="button"
        @click="emit('convert-todo', item.id)"
        class="convert-btn"
      >
        ToDo化
      </button>

      <button
        type="button"
        @click="emit('delete-item', item.id)"
        class="del-btn"
      >
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>
  </div>
</template>

<style scoped>
.item-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px;
  border-radius: 12px;
  margin-bottom: 10px;
}
.todo-card {
  border: 1.5px solid #dcdcdc;
}
.memo-card {
  border: 2px dashed #c8c4b8;
}

.card-fresh {
  background-color: #ffffff;
}
.icon-fresh {
  color: #2f9e44;
}
.card-warning {
  background-color: #fff3bf;
  border-color: #e6d27a;
}
.icon-warning {
  color: #e67700;
}
.card-danger {
  background-color: #ffa8a8;
  border-color: #e07a7a;
}
.icon-danger {
  color: #e03131;
}

.edit-input {
  font-size: 0.95rem;
  padding: 4px 8px;
  border: 1px solid #4a90e2;
  border-radius: 6px;
  box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.2);
}
.card-left {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
}
.checkbox {
  width: 20px;
  height: 20px;
  cursor: pointer;
}
.item-text {
  font-weight: bold;
  font-size: 0.95rem;
  cursor: pointer;
}
.card-right {
  display: flex;
  align-items: center;
  gap: 8px;
}
.status-badge {
  background: rgba(255, 255, 255, 0.85);
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: bold;
}
.convert-btn {
  background: #74b9ff;
  border: none;
  border-radius: 12px;
  padding: 5px 10px;
  font-size: 0.8rem;
  font-weight: bold;
  cursor: pointer;
}
.del-btn {
  background: transparent;
  border: none;
  color: #777;
  font-size: 0.7rem;
  cursor: pointer;
}
</style>
