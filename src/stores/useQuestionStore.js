import { create } from 'zustand';
import { questionApi } from '../api/question.api';

const useQuestionStore = create((set) => ({
  questions: [],
  currentQuestion: null,
  loading: false,
  error: null,

  fetchQuestions: async () => {
    set({ loading: true, error: null });
    try {
      const res = await questionApi.getAllQuestions();
      set({ questions: res.data.data, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || 'Failed to fetch questions', loading: false });
    }
  },

  fetchQuestionById: async (id) => {
    set({ loading: true, error: null, currentQuestion: null });
    try {
      const res = await questionApi.getQuestionById(id);
      set({ currentQuestion: res.data.data, loading: false });
      return res.data.data;
    } catch (err) {
      set({ error: err.response?.data?.message || 'Failed to fetch question', loading: false });
      return null;
    }
  },

  createQuestion: async (data) => {
    const res = await questionApi.createQuestion(data);
    set((state) => ({ questions: [...state.questions, res.data.data] }));
    return res.data.data;
  },

  updateQuestion: async (id, data) => {
    const res = await questionApi.updateQuestion(id, data);
    set((state) => ({
      questions: state.questions.map((q) => (q._id === id ? res.data.data : q)),
      currentQuestion: state.currentQuestion?._id === id ? res.data.data : state.currentQuestion,
    }));
    return res.data.data;
  },

  deleteQuestion: async (id) => {
    await questionApi.deleteQuestion(id);
    set((state) => ({
      questions: state.questions.filter((q) => q._id !== id),
      currentQuestion: state.currentQuestion?._id === id ? null : state.currentQuestion,
    }));
  },

  clearCurrentQuestion: () => set({ currentQuestion: null }),
}));

export default useQuestionStore;
