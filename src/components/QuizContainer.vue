<template>
  <main class="min-h-screen bg-slate-950 py-12 px-4 text-slate-200">
    <section class="max-w-2xl mx-auto">
      <header class="text-center mb-10">
        <h1 class="text-4xl font-black text-white tracking-tight mb-2">
          Secure Dev <span class="text-blue-500">Quiz</span>
        </h1>
        <p class="text-slate-400 text-sm">
          Fortalece tus conocimientos en seguridad
        </p>

        <span>{{ currentQuestion?.id }} / {{ questions.length }}</span>
      </header>

      <div
        v-if="!isFinished"
        class="w-full bg-slate-800 h-2 rounded-full mb-8 overflow-hidden border border-slate-700 shadow-inner"
      >
        <div
          class="bg-linear-to-r from-blue-600 to-indigo-500 h-full transition-all duration-700 ease-out"
          :style="{ width: `${(currentIndex / questions.length) * 100}%` }"
        ></div>
      </div>

      <div class="relative min-h-100">
        <QuestionCard
          v-if="!isFinished && currentQuestion"
          :question="currentQuestion"
          :show-feedback="showFeedback"
          :selected-answer="selectedAnswer"
          @answer="checkAnswer"
          @next-question="nextQuestion"
        />

        <div
          v-else-if="isFinished"
          class="text-center p-10 bg-slate-900 shadow-2xl rounded-3xl border border-slate-800 animate-in zoom-in duration-300"
        >
          <div class="text-7xl mb-6 drop-shadow-lg">
            {{ correctAnswersCount / questions.length > 0.7 ? "🏆" : "📖" }}
          </div>

          <h2 class="text-3xl font-bold text-white mb-2">¡Resultado Final!</h2>

          <div
            class="bg-slate-950/50 rounded-2xl p-6 my-8 border border-slate-800"
          >
            <p
              class="text-slate-500 uppercase tracking-widest text-xs font-bold mb-1"
            >
              Puntuación lograda
            </p>
            <p class="text-6xl font-black text-blue-500">
              {{ correctAnswersCount }}
              <span class="text-2xl text-slate-600"
                >/ {{ questions.length }}</span
              >
            </p>
          </div>

          <p class="text-slate-300 mb-8 leading-relaxed">
            {{
              correctAnswersCount / questions.length === 1
                ? "¡Increíble! Tienes un dominio total del desarrollo seguro."
                : "Buen intento. Repasar las explicaciones te ayudará a no fallar la próxima vez."
            }}
          </p>

          <button
            @click="saveResult"
            class="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-900/20 active:scale-95"
          >
            Guardar y Reintentar
          </button>
        </div>
      </div>

      <div class="mt-16 pt-8 border-t border-slate-800">
        <QuizHistory :history="history" />
      </div>
    </section>
  </main>
</template>
<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import type { Question, QuizResult } from "../types";
import QuestionCard from "./QuestionCard.vue";
import QuizHistory from "./QuizHistory.vue";

const questions = ref<Question[]>([]);
const currentIndex = ref(0);
const selectedAnswer = ref<number | null>(null);
const showFeedback = ref(false);
const correctAnswersCount = ref(0);
const history = ref<QuizResult[]>([]);

const currentQuestion = computed(() => questions.value[currentIndex.value]);

const isFinished = computed(() => {
  return (
    questions.value.length > 0 && currentIndex.value >= questions.value.length
  );
});

const getQuestions = async (): Promise<Question[]> => {
  try {
    const response = await fetch("/data.json");
    if (!response.ok) throw new Error("Fetch failed");
    return (await response.json()) as Question[];
  } catch (error) {
    console.error(error);
    return [];
  }
};

const checkAnswer = (optionId: number) => {
  if (showFeedback.value) return;

  selectedAnswer.value = optionId;
  showFeedback.value = true;

  if (optionId === currentQuestion.value?.correctAnswer) {
    correctAnswersCount.value++;
  }
};

const nextQuestion = () => {
  selectedAnswer.value = null;
  showFeedback.value = false;
  currentIndex.value++;
};

const restartQuiz = () => {
  currentIndex.value = 0;
  selectedAnswer.value = null;
  showFeedback.value = false;
  correctAnswersCount.value = 0;
};

onMounted(async () => {
  questions.value = await getQuestions();

  const savedHistory = localStorage.getItem("quiz-history");
  if (savedHistory) {
    history.value = JSON.parse(savedHistory);
  }
});

const saveResult = () => {
  const total = questions.value.length;
  const newResult: QuizResult = {
    date: new Date().toLocaleString(),
    correct: correctAnswersCount.value,
    incorrect: total - correctAnswersCount.value,
    percentage: Math.round((correctAnswersCount.value / total) * 100),
  };

  history.value.unshift(newResult); // Añadir al principio de la lista
  localStorage.setItem("quiz-history", JSON.stringify(history.value));

  restartQuiz();
};
</script>
