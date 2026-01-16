<template>
  <section
    v-if="question"
    class="text-slate-100 animate-in fade-in duration-500"
  >
    <h3 class="text-2xl font-semibold mb-6 leading-tight text-white">
      {{ question.question }}
    </h3>

    <div class="flex flex-col gap-4">
      <button
        v-for="(option, index) in question.options"
        :key="index"
        @click="$emit('answer', index)"
        :disabled="showFeedback"
        :class="[
          'relative w-full p-4 text-left border-2 rounded-xl transition-all duration-300 font-medium group hover:cursor-pointer',

          // Lógica de colores tras responder
          showFeedback && index === question.correctAnswer
            ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
            : showFeedback && selectedAnswer === index
            ? 'border-rose-500 bg-rose-500/10 text-rose-400'
            : 'border-slate-700 bg-slate-800/50 hover:border-blue-500 hover:bg-slate-800 text-slate-300',

          // Estado deshabilitado pero no seleccionado
          showFeedback &&
          index !== question.correctAnswer &&
          index !== selectedAnswer
            ? 'opacity-50'
            : '',
        ]"
      >
        <div class="flex justify-between items-center">
          <span>{{ option }}</span>

          <div
            v-if="showFeedback"
            class="flex items-center justify-center w-6 h-6 rounded-full"
          >
            <span v-if="index === question.correctAnswer" class="text-xl"
              >✅</span
            >
            <span v-else-if="selectedAnswer === index" class="text-xl">❌</span>
          </div>
        </div>
      </button>
    </div>

    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
    >
      <div
        v-if="showFeedback"
        class="mt-8 p-5 rounded-2xl bg-slate-800 border border-slate-700 shadow-2xl"
      >
        <div
          class="flex items-center gap-2 mb-3 text-blue-400 font-bold uppercase text-xs tracking-wider"
        >
          <span class="w-2 h-2 rounded-full bg-blue-500"></span>
          Explicación
        </div>
        <p class="text-slate-300 leading-relaxed italic">
          {{ question.explanation }}
        </p>

        <button
          class="w-full mt-6 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98]"
          @click="$emit('nextQuestion')"
        >
          Siguiente pregunta →
        </button>
      </div>
    </transition>
  </section>
</template>

<script setup lang="ts">
import type { Question } from "../types";

interface Props {
  question: Question | undefined;
  showFeedback: boolean;
  selectedAnswer: number | null;
}

defineProps<Props>();

defineEmits<{
  answer: [id: number];
  nextQuestion: [void];
}>();
</script>
