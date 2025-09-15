import React, { useState, useEffect } from "react";
import {
  Plus,
  MessageSquare,
  Clock,
  Edit3,
  Trash2,
  Search,
  User,
  ChevronDown,
} from "lucide-react";

// Mock user data
const mockUser = {
  id: 1,
  name: "John Doe",
  avatar: "JD",
};

const isLoggedIn = true;

// Mock initial data
const initialQuestions = [
  {
    id: 1,
    title: "How do I implement React hooks in functional components?",
    description:
      "I'm new to React hooks and want to understand how to use useState and useEffect properly in my components.",
    userId: 2,
    userName: "Sarah Wilson",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    answers: [
      {
        id: 1,
        content:
          "React hooks are functions that let you use state and other React features in functional components. useState returns an array with the current state value and a setter function.",
        userId: 3,
        userName: "Mike Johnson",
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
      },
      {
        id: 2,
        content:
          "useEffect is used for side effects like data fetching, subscriptions, or manually changing the DOM. It runs after every render by default.",
        userId: 1,
        userName: "John Doe",
        timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      },
    ],
  },
  {
    id: 2,
    title: "Best practices for CSS Grid vs Flexbox?",
    description:
      "When should I use CSS Grid over Flexbox? What are the main differences and use cases?",
    userId: 4,
    userName: "Emma Davis",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    answers: [],
  },
  {
    id: 3,
    title: "Understanding JavaScript closures",
    description:
      "Can someone explain closures in JavaScript with practical examples? I'm struggling to grasp this concept.",
    userId: 1,
    userName: "John Doe",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    answers: [
      {
        id: 3,
        content:
          "A closure is when an inner function has access to variables from an outer function's scope even after the outer function has returned. This is very powerful for creating private variables and callbacks.",
        userId: 5,
        userName: "Alex Chen",
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      },
    ],
  },
];

type Answer = {
  id: number;
  content: string;
  userId: number;
  userName: string;
  timestamp: Date;
};

type Question = {
  id: number;
  title: string;
  description: string;
  userId: number;
  userName: string;
  timestamp: Date;
  answers: Answer[];
};

type SortOption = "recent" | "mostAnswered" | "unanswered";

const CommunityQA: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("recent");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingQuestion, setEditingQuestion] = useState<number | null>(null);
  const [editingAnswer, setEditingAnswer] = useState<number | null>(null);
  const [showAnswerForm, setShowAnswerForm] = useState<number | null>(null);

  // Question form state
  const [newQuestion, setNewQuestion] = useState({
    title: "",
    description: "",
  });
  const [questionErrors, setQuestionErrors] = useState({
    title: "",
    description: "",
  });

  // Answer form state
  const [newAnswer, setNewAnswer] = useState("");
  const [answerError, setAnswerError] = useState("");

  // Edit states
  const [editQuestionData, setEditQuestionData] = useState({
    title: "",
    description: "",
  });
  const [editAnswerContent, setEditAnswerContent] = useState("");

  useEffect(() => {
    console.log("CommunityQA component mounted");
  }, []);

  const getTimeAgo = (timestamp: Date): string => {
    const now = new Date();
    const diffInSeconds = Math.floor(
      (now.getTime() - timestamp.getTime()) / 1000
    );

    if (diffInSeconds < 60) return "just now";
    if (diffInSeconds < 3600)
      return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400)
      return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
  };

  const validateQuestionForm = (): boolean => {
    const errors = { title: "", description: "" };
    let isValid = true;

    if (!newQuestion.title.trim()) {
      errors.title = "Title is required";
      isValid = false;
    } else if (newQuestion.title.trim().length < 10) {
      errors.title = "Title must be at least 10 characters";
      isValid = false;
    }

    if (!newQuestion.description.trim()) {
      errors.description = "Description is required";
      isValid = false;
    } else if (newQuestion.description.trim().length < 20) {
      errors.description = "Description must be at least 20 characters";
      isValid = false;
    }

    setQuestionErrors(errors);
    return isValid;
  };

  const validateAnswer = (content: string): boolean => {
    if (!content.trim()) {
      setAnswerError("Answer cannot be empty");
      return false;
    }
    if (content.trim().length < 10) {
      setAnswerError("Answer must be at least 10 characters");
      return false;
    }
    setAnswerError("");
    return true;
  };

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateQuestionForm()) return;

    const question: Question = {
      id: Date.now(),
      title: newQuestion.title.trim(),
      description: newQuestion.description.trim(),
      userId: mockUser.id,
      userName: mockUser.name,
      timestamp: new Date(),
      answers: [],
    };

    setQuestions((prev) => [question, ...prev]);
    setNewQuestion({ title: "", description: "" });
    setShowQuestionForm(false);
    setQuestionErrors({ title: "", description: "" });
  };

  const handleAnswerSubmit = (questionId: number) => {
    if (!validateAnswer(newAnswer)) return;

    const answer: Answer = {
      id: Date.now(),
      content: newAnswer.trim(),
      userId: mockUser.id,
      userName: mockUser.name,
      timestamp: new Date(),
    };

    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId ? { ...q, answers: [...q.answers, answer] } : q
      )
    );

    setNewAnswer("");
    setShowAnswerForm(null);
    setAnswerError("");
  };

  const handleDeleteQuestion = (questionId: number) => {
    if (window.confirm("Are you sure you want to delete this question?")) {
      setQuestions((prev) => prev.filter((q) => q.id !== questionId));
    }
  };

  const handleEditQuestion = (
    questionId: number,
    newData: { title: string; description: string }
  ) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === questionId ? { ...q, ...newData } : q))
    );
    setEditingQuestion(null);
  };

  const handleDeleteAnswer = (questionId: number, answerId: number) => {
    if (window.confirm("Are you sure you want to delete this answer?")) {
      setQuestions((prev) =>
        prev.map((q) =>
          q.id === questionId
            ? { ...q, answers: q.answers.filter((a) => a.id !== answerId) }
            : q
        )
      );
    }
  };

  const handleEditAnswer = (
    questionId: number,
    answerId: number,
    newContent: string
  ) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? {
              ...q,
              answers: q.answers.map((a) =>
                a.id === answerId ? { ...a, content: newContent } : a
              ),
            }
          : q
      )
    );
    setEditingAnswer(null);
  };

  const getSortedAndFilteredQuestions = (): Question[] => {
    let filtered = questions.filter(
      (q) =>
        q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.userName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    switch (sortBy) {
      case "mostAnswered":
        return filtered.sort((a, b) => b.answers.length - a.answers.length);
      case "unanswered":
        return filtered
          .filter((q) => q.answers.length === 0)
          .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
      case "recent":
      default:
        return filtered.sort(
          (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
        );
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <User className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Please log in
          </h2>
          <p className="text-gray-600">
            You need to be logged in to access the community Q&A.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Community Q&A
          </h1>
          <p className="text-gray-600">
            Ask questions, share knowledge, and help others learn.
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-4">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search questions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Sort */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="recent">Most Recent</option>
                  <option value="mostAnswered">Most Answered</option>
                  <option value="unanswered">Unanswered</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Ask Question Button */}
            <button
              onClick={() => setShowQuestionForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Ask Question
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-6 text-sm text-gray-600">
            <span>{questions.length} total questions</span>
            <span>
              {questions.filter((q) => q.answers.length === 0).length}{" "}
              unanswered
            </span>
            <span>
              {questions.reduce((acc, q) => acc + q.answers.length, 0)} total
              answers
            </span>
          </div>
        </div>

        {/* Question Form */}
        {showQuestionForm && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Ask a New Question
            </h3>
            <form onSubmit={handleQuestionSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Title *
                </label>
                <input
                  type="text"
                  id="title"
                  value={newQuestion.title}
                  onChange={(e) =>
                    setNewQuestion((prev) => ({
                      ...prev,
                      title: e.target.value,
                    }))
                  }
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    questionErrors.title ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Enter a descriptive title for your question"
                />
                {questionErrors.title && (
                  <p className="text-red-500 text-sm mt-1">
                    {questionErrors.title}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Description *
                </label>
                <textarea
                  id="description"
                  rows={4}
                  value={newQuestion.description}
                  onChange={(e) =>
                    setNewQuestion((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    questionErrors.description
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="Provide more details about your question"
                />
                {questionErrors.description && (
                  <p className="text-red-500 text-sm mt-1">
                    {questionErrors.description}
                  </p>
                )}
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                >
                  Post Question
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowQuestionForm(false);
                    setNewQuestion({ title: "", description: "" });
                    setQuestionErrors({ title: "", description: "" });
                  }}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Questions List */}
        <div className="space-y-6">
          {getSortedAndFilteredQuestions().length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <MessageSquare className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No questions found
              </h3>
              <p className="text-gray-600 mb-4">
                {searchQuery
                  ? "Try adjusting your search terms."
                  : "Be the first to ask a question!"}
              </p>
              {!searchQuery && (
                <button
                  onClick={() => setShowQuestionForm(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                >
                  Ask the First Question
                </button>
              )}
            </div>
          ) : (
            getSortedAndFilteredQuestions().map((question) => (
              <div
                key={question.id}
                className="bg-white rounded-lg shadow-sm p-6"
              >
                {/* Question Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    {editingQuestion === question.id ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={editQuestionData.title}
                          onChange={(e) =>
                            setEditQuestionData((prev) => ({
                              ...prev,
                              title: e.target.value,
                            }))
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <textarea
                          rows={3}
                          value={editQuestionData.description}
                          onChange={(e) =>
                            setEditQuestionData((prev) => ({
                              ...prev,
                              description: e.target.value,
                            }))
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              handleEditQuestion(question.id, editQuestionData)
                            }
                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded text-sm font-medium transition-colors duration-200"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingQuestion(null)}
                            className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1.5 rounded text-sm font-medium transition-colors duration-200"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {question.title}
                        </h3>
                        <p className="text-gray-700 mb-3">
                          {question.description}
                        </p>
                      </>
                    )}

                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xs font-medium">
                          {question.userName.charAt(0)}
                        </div>
                        <span>{question.userName}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{getTimeAgo(question.timestamp)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="h-4 w-4" />
                        <span>
                          {question.answers.length}{" "}
                          {question.answers.length === 1 ? "answer" : "answers"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {question.userId === mockUser.id &&
                    editingQuestion !== question.id && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingQuestion(question.id);
                            setEditQuestionData({
                              title: question.title,
                              description: question.description,
                            });
                          }}
                          className="text-gray-400 hover:text-blue-600 transition-colors duration-200"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteQuestion(question.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors duration-200"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                </div>

                {/* Answers */}
                {question.answers.length > 0 && (
                  <div className="border-t pt-4 mt-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-3">
                      {question.answers.length}{" "}
                      {question.answers.length === 1 ? "Answer" : "Answers"}
                    </h4>
                    <div className="space-y-4">
                      {question.answers.map((answer) => (
                        <div
                          key={answer.id}
                          className="bg-gray-50 rounded-lg p-4"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              {editingAnswer === answer.id ? (
                                <div className="space-y-3">
                                  <textarea
                                    rows={3}
                                    value={editAnswerContent}
                                    onChange={(e) =>
                                      setEditAnswerContent(e.target.value)
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  />
                                  <div className="flex gap-2">
                                    <button
                                      onClick={() =>
                                        handleEditAnswer(
                                          question.id,
                                          answer.id,
                                          editAnswerContent
                                        )
                                      }
                                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded text-sm font-medium transition-colors duration-200"
                                    >
                                      Save
                                    </button>
                                    <button
                                      onClick={() => setEditingAnswer(null)}
                                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1.5 rounded text-sm font-medium transition-colors duration-200"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <>
                                  <p className="text-gray-700 mb-2">
                                    {answer.content}
                                  </p>
                                  <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <div className="flex items-center gap-1">
                                      <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-xs font-medium">
                                        {answer.userName.charAt(0)}
                                      </div>
                                      <span>{answer.userName}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Clock className="h-3 w-3" />
                                      <span>
                                        {getTimeAgo(answer.timestamp)}
                                      </span>
                                    </div>
                                  </div>
                                </>
                              )}
                            </div>

                            {answer.userId === mockUser.id &&
                              editingAnswer !== answer.id && (
                                <div className="flex gap-2 ml-3">
                                  <button
                                    onClick={() => {
                                      setEditingAnswer(answer.id);
                                      setEditAnswerContent(answer.content);
                                    }}
                                    className="text-gray-400 hover:text-blue-600 transition-colors duration-200"
                                  >
                                    <Edit3 className="h-3 w-3" />
                                  </button>
                                  <button
                                    onClick={() =>
                                      handleDeleteAnswer(question.id, answer.id)
                                    }
                                    className="text-gray-400 hover:text-red-600 transition-colors duration-200"
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </button>
                                </div>
                              )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Answer Form */}
                <div className="border-t pt-4 mt-4">
                  {showAnswerForm === question.id ? (
                    <div className="space-y-3">
                      <textarea
                        rows={3}
                        value={newAnswer}
                        onChange={(e) => setNewAnswer(e.target.value)}
                        placeholder="Write your answer..."
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          answerError ? "border-red-500" : "border-gray-300"
                        }`}
                      />
                      {answerError && (
                        <p className="text-red-500 text-sm">{answerError}</p>
                      )}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAnswerSubmit(question.id)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                        >
                          Post Answer
                        </button>
                        <button
                          onClick={() => {
                            setShowAnswerForm(null);
                            setNewAnswer("");
                            setAnswerError("");
                          }}
                          className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowAnswerForm(question.id)}
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-200"
                    >
                      Answer this question
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CommunityQA;
