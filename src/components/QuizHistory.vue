<template>
  <div class="mt-12 w-full max-w-2xl mx-auto">
    <h3 class="text-xl font-bold text-slate-200 mb-4 flex items-center gap-2">
      <span class="text-blue-500 text-2xl">📊</span> Historial de Intentos
    </h3>

    <div class="space-y-3">
      <p v-if="history.length === 0" class="text-slate-500 italic">
        Aún no tienes puntuaciones registradas.
      </p>

      <div
        v-for="(res, index) in history"
        :key="index"
        class="bg-slate-900 border border-slate-800 p-4 rounded-xl flex justify-between items-center shadow-lg"
      >
        <div>
          <p class="text-xs text-slate-500 uppercase font-bold">
            {{ res.date }}
          </p>
          <div class="flex gap-4 mt-1">
            <span class="text-emerald-400 text-sm font-medium"
              >✅ {{ res.correct }}</span
            >
            <span class="text-rose-400 text-sm font-medium"
              >❌ {{ res.incorrect }}</span
            >
          </div>
        </div>

        <div class="text-right">
          <span
            :class="[
              'text-2xl font-black',
              res.percentage >= 70 ? 'text-emerald-500' : 'text-yellow-500',
            ]"
          >
            {{ res.percentage }}%
          </span>
        </div>
      </div>
    </div>

    <button
      v-if="history.length > 0"
      @click="clearHistory"
      class="mt-4 text-xs text-slate-600 hover:text-rose-400 transition"
    >
      Limpiar historial
    </button>
  </div>
</template>

<script setup lang="ts">
import type { QuizResult } from "../types";

defineProps<{ history: QuizResult[] }>();
const emit = defineEmits(["clear"]);

const clearHistory = () => {
  if (confirm("¿Seguro que quieres borrar tu progreso?")) {
    localStorage.removeItem("quiz-history");
    emit("clear");
  }
};
</script>
