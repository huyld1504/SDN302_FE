import { createBrowserRouter } from 'react-router-dom';
import AppLayout from '../layouts/AppLayout';
import AuthLayout from '../layouts/AuthLayout';
import QuizLayout from '../layouts/QuizLayout';
import QuestionLayout from '../layouts/QuestionLayout';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import QuizListPage from '../pages/quizzes/QuizListPage';
import QuizDetailPage from '../pages/quizzes/QuizDetailPage';
import QuizTakePage from '../pages/quizzes/QuizTakePage';
import QuizFormPage from '../pages/quizzes/QuizFormPage';
import QuestionListPage from '../pages/questions/QuestionListPage';
import QuestionFormPage from '../pages/questions/QuestionFormPage';

const routesPath = {
  home: '/',
  login: '/login',
  register: '/register',
  quiz: {
    list: '/quizzes',
    create: '/quizzes/create',
    detail: '/quizzes/:id',
    edit: '/quizzes/:id/edit',
    take: '/quizzes/:id/take',
    getDetail: (id) => `/quizzes/${id}`,
    getEdit: (id) => `/quizzes/${id}/edit`,
    getTake: (id) => `/quizzes/${id}/take`,
  },
  question: {
    list: '/questions',
    create: '/questions/create',
    detail: '/questions/:id',
    edit: '/questions/:id/edit',
    getDetail: (id) => `/questions/${id}`,
    getEdit: (id) => `/questions/${id}/edit`,
  },
};

const routers = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: routesPath.home,
        element: <HomePage />,
      },
      {
        element: <AuthLayout />,
        children: [
          {
            path: routesPath.login,
            element: <LoginPage />,
          },
          {
            path: routesPath.register,
            element: <RegisterPage />,
          },
        ],
      },
      {
        element: <QuizLayout />,
        children: [
          {
            path: routesPath.quiz.list,
            element: <QuizListPage />,
          },
          {
            path: routesPath.quiz.create,
            element: <QuizFormPage />,
          },
          {
            path: routesPath.quiz.detail,
            element: <QuizDetailPage />,
          },
          {
            path: routesPath.quiz.edit,
            element: <QuizFormPage />,
          },
          {
            path: routesPath.quiz.take,
            element: <QuizTakePage />,
          },
        ],
      },
      {
        element: <QuestionLayout />,
        children: [
          {
            path: routesPath.question.list,
            element: <QuestionListPage />,
          },
          {
            path: routesPath.question.create,
            element: <QuestionFormPage />,
          },
          {
            path: routesPath.question.edit,
            element: <QuestionFormPage />,
          },
        ],
      },
    ],
  },
]);

export { routesPath };
export default routers;