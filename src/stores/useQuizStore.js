import { create } from 'zustand';
import { quizApi } from '../api/quiz.api';

const useQuizStore = create((set) => ({
  quizzes: [],
  currentQuiz: null,
  loading: false,
  error: null,

  fetchQuizzes: async (title) => {
    set({ loading: true, error: null });
    try {
      const res = await quizApi.getQuizzes(title);
      set({ quizzes: res.data.data, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || 'Failed to fetch quizzes', loading: false });
    }
  },

  fetchQuizById: async (id) => {
    set({ loading: true, error: null, currentQuiz: null });
    try {
      const res = await quizApi.getQuizById(id);
      set({ currentQuiz: res.data.data, loading: false });
      return res.data.data;
    } catch (err) {
      set({ error: err.response?.data?.message || 'Failed to fetch quiz', loading: false });
      return null;
    }
  },

  createQuiz: async (data) => {
    const res = await quizApi.createQuiz(data);
    set((state) => ({ quizzes: [...state.quizzes, res.data.data] }));
    return res.data.data;
  },

  updateQuiz: async (id, data) => {
    const res = await quizApi.updateQuiz(id, data);
    set((state) => ({
      quizzes: state.quizzes.map((q) => (q._id === id ? res.data.data : q)),
      currentQuiz: state.currentQuiz?._id === id ? res.data.data : state.currentQuiz,
    }));
    return res.data.data;
  },

  deleteQuiz: async (id) => {
    await quizApi.deleteQuiz(id);
    set((state) => ({
      quizzes: state.quizzes.filter((q) => q._id !== id),
      currentQuiz: state.currentQuiz?._id === id ? null : state.currentQuiz,
    }));
  },

  addQuestionToQuiz: async (quizId, data) => {
    const res = await quizApi.addQuestionToQuiz(quizId, data);
    set((state) => ({
      currentQuiz: state.currentQuiz?._id === quizId ? res.data.data : state.currentQuiz,
    }));
    return res.data.data;
  },

  addQuestionsToQuiz: async (quizId, data) => {
    const res = await quizApi.addQuestionsToQuiz(quizId, data);
    set((state) => ({
      currentQuiz: state.currentQuiz?._id === quizId ? res.data.data : state.currentQuiz,
    }));
    return res.data.data;
  },

  clearCurrentQuiz: () => set({ currentQuiz: null }),
}));

export default useQuizStore;
