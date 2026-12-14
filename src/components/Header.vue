<script setup>
// 完了数と残りの数を表示する

// App.vueから完了数と残りの数を受け取る
defineProps({
  doneCount: Number,
  remainingCount: Number,
});

// 今日の日付を[YYYY年MM月DD日 (月)]形式で取得
const formatToday = () => {
  const days = ["日", "月", "火", "水", "木", "金", "土"];
  const d = new Date();

  // 実際の月に合わせるには+1する
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 (${days[d.getDay()]})`;
};
</script>

<template>
  <header class="header">
    <h1>{{ formatToday() }}</h1>
    <div class="progress-badge">
      今日の完了: {{ doneCount }}件 / 残り: {{ remainingCount }}件
    </div>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
.header h1 {
  font-size: 1.25rem;
  margin: 0;
}
.progress-badge {
  background: #e9e8e4;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: bold;
}
</style>
