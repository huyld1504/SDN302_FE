import axiosClient from './axiosClient';

export const quizApi = {
  getQuizzes: (title) =>
    axiosClient.get('/quizzes', { params: title ? { title } : {} }),
  getQuizById: (id) => axiosClient.get(`/quizzes/${id}`),
  createQuiz: (data) => axiosClient.post('/quizzes', data),
  updateQuiz: (id, data) => axiosClient.put(`/quizzes/${id}`, data),
  deleteQuiz: (id) => axiosClient.delete(`/quizzes/${id}`),
  addQuestionToQuiz: (quizId, data) =>
    axiosClient.post(`/quizzes/${quizId}/question`, data),
  addQuestionsToQuiz: (quizId, data) =>
    axiosClient.post(`/quizzes/${quizId}/questions`, data),
  getQuizWithCapitalQuestions: (quizId) =>
    axiosClient.get(`/quizzes/${quizId}/populate`),
};
