<script setup>
import { ref, computed, onMounted } from "vue";
import { ref as dbRef, onValue, push, update, remove } from "firebase/database";
import { db } from "./main";

import Header from "./components/Header.vue";
import ItemInput from "./components/ItemInput.vue";
import ItemCard from "./components/ItemCard.vue";

// Realtime Database上のフォルダ: items
const itemsRef = dbRef(db, "items");
const items = ref([]);

// 今日の日付（YYYY-MM-DD形式）を取得
const getTodayStr = () => {
  const d = new Date();
  //return `2026-11-10`; // 日付確認用
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

// データの読み込み（DBが変わったら画面も自動更新）
onMounted(() => {
  // データベースの中身を常に見張っておく
  onValue(itemsRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      const list = [];
      Object.keys(data).forEach((key) => {
        list.push({
          id: key,
          text: data[key].text,
          type: data[key].type,
          isDone: data[key].isDone,
          createdAt: data[key].createdAt,
        });
      });
      items.value = list.reverse(); // 新しいものを上に表示
    } else {
      items.value = [];
    }
  });
});

// *データを振り分ける* 表示用リスト
// 全データのうち、todoでかつ、未完了のものを抽出
const activeTodos = computed(() =>
  items.value.filter((i) => i.type === "todo" && !i.isDone),
);
// 全データのうち、memoでかつ、未完了のものを抽出
const activeMemos = computed(() =>
  items.value.filter((i) => i.type === "memo" && !i.isDone),
);

// カウンター
const doneCount = computed(() => items.value.filter((i) => i.isDone).length);
const remainingCount = computed(
  () => items.value.filter((i) => !i.isDone).length,
);

// 新規追加(ItemInputから取得：add)
const addItem = ({ text, type }) => {
  push(itemsRef, {
    text, // 内容
    type, // todo・memo
    isDone: false, // 完了・未完了
    createdAt: getTodayStr(), // 作成日
  });
};

// 編集(ItemCardから取得：upd)
const editItem = ({ id, newText }) => {
  update(dbRef(db, `items/${id}`), { text: newText, createdAt: getTodayStr() });
};

// 完了状態に切り替える(ItemCardから取得：upd)
const toggleDone = (id) => {
  const target = items.value.find((i) => i.id === id);
  if (target) {
    update(dbRef(db, `items/${id}`), { isDone: !target.isDone });
  }
};

// memo→todoへ変換(ItemCardから取得：upd)
const convertToTodo = (id) => {
  update(dbRef(db, `items/${id}`), { type: "todo" });
};

// 削除(ItemCardから取得：del)
const deleteItem = (id) => {
  remove(dbRef(db, `items/${id}`));
};
</script>

<template>
  <div class="app-container">
    <Header :done-count="doneCount" :remaining-count="remainingCount" />
    <ItemInput @add-item="addItem" />

    <section class="section-box">
      <h2><i class="fa-solid fa-circle-check"></i> 今日のToDo</h2>
      <p v-if="activeTodos.length === 0" class="empty-msg">
        未完了のToDoはありません
      </p>
      <ItemCard
        v-for="todo in activeTodos"
        :key="todo.id"
        :item="todo"
        @toggle-done="toggleDone"
        @delete-item="deleteItem"
        @edit-item="editItem"
      />
    </section>

    <section class="section-box">
      <h2><i class="fa-solid fa-pencil"></i> 残っているメモ</h2>
      <p v-if="activeMemos.length === 0" class="empty-msg">
        残っているメモはありません
      </p>
      <ItemCard
        v-for="memo in activeMemos"
        :key="memo.id"
        :item="memo"
        @convert-todo="convertToTodo"
        @delete-item="deleteItem"
        @edit-item="editItem"
      />
    </section>
  </div>
</template>

<style scoped>
.app-container {
  max-width: 540px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f7f7f5;
  min-height: 100vh;
  font-family: sans-serif;
  color: #222;
}
.section-box {
  background: #fff;
  padding: 16px;
  border-radius: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
  margin-bottom: 20px;
}
.section-box h2 {
  font-size: 1.05rem;
  margin: 0 0 12px 0;
}
.empty-msg {
  color: #888;
  font-size: 0.9rem;
  text-align: center;
  margin: 12px 0;
}
</style>
