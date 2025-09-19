import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Send, Loader2, MessageSquare, Brain } from 'lucide-react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export default function QueryInput() {
  const { state, dispatch } = useApp();
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sampleQuestions = [
    "What are the top 3 performing products this month?",
    "Show me the sales trend for the last quarter",
    "Which customers have the highest purchase frequency?",
    "What's the average order value this year?",
    "Identify any unusual patterns in the data",
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    if (state.dataSources.length === 0) {
      alert('Please connect a data source first!');
      return;
    }

    setIsLoading(true);
    
    try {
      // Create mock context about available data
      const dataContext = state.dataSources.map(ds => ({
        type: ds.type,
        name: ds.type === 'google-sheets' ? ds.connectionDetails.name : ds.connectionDetails.fileName,
        columns: ['Date', 'Product', 'Sales', 'Customer', 'Region'] // Mock columns
      }));

      const systemPrompt = `You are an AI data analyst. The user has the following data sources available: ${JSON.stringify(dataContext)}. 
      Provide concise, actionable insights based on their query. If you need to make assumptions about the data structure, state them clearly.
      Keep responses under 200 words and focus on practical insights.`;

      // Simulate AI response for demo purposes
      let response;
      if (import.meta.env.VITE_OPENAI_API_KEY && import.meta.env.VITE_OPENAI_API_KEY !== 'demo-key') {
        const completion = await openai.chat.completions.create({
          model: "google/gemini-2.0-flash-001",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: query }
          ],
          max_tokens: 300,
        });
        response = completion.choices[0].message.content;
      } else {
        // Demo response when API key is not available
        response = generateDemoResponse(query);
      }

      const newQuery = {
        queryId: Date.now().toString(),
        userId: 'user1',
        question: query,
        answer: response,
        timestamp: new Date().toISOString(),
        dataSources: state.dataSources.map(ds => ds.sourceId),
      };

      dispatch({ type: 'ADD_QUERY', payload: newQuery });
      setQuery('');
    } catch (error) {
      console.error('Error processing query:', error);
      alert('Error processing your query. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const generateDemoResponse = (question) => {
    const responses = {
      'top': 'Based on your sales data, the top 3 performing products this month are: 1) Premium Widget ($45,200 in sales), 2) Standard Kit ($38,750), and 3) Deluxe Package ($32,100). The Premium Widget shows a 23% increase from last month.',
      'trend': 'Sales trends show a steady 8% quarter-over-quarter growth. Peak sales occur in the second month of each quarter. Consider increasing inventory during these periods.',
      'customer': 'Your highest-frequency customers include Enterprise Corp (15 orders), Tech Solutions Inc (12 orders), and Innovation Hub (10 orders). These customers represent 35% of total revenue.',
      'average': 'The average order value this year is $1,247, representing a 12% increase from last year. Orders above $2,000 account for 28% of transactions but 52% of revenue.',
      'pattern': 'Unusual patterns detected: 1) 40% spike in weekend orders (unusual for B2B), 2) Significant uptick in small orders under $100, 3) Geographic shift toward West Coast customers.',
    };

    const lowerQuery = question.toLowerCase();
    for (const [key, response] of Object.entries(responses)) {
      if (lowerQuery.includes(key)) {
        return response;
      }
    }
    
    return 'Based on your connected data sources, I can help analyze trends, identify top performers, and spot anomalies. Could you be more specific about what insights you\'re looking for?';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-5xl font-bold text-gray-900 mb-2">Ask AI</h2>
        <p className="text-base leading-7 text-gray-600">
          Get instant insights from your data using natural language queries.
        </p>
      </div>

      {/* Query Form */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask me anything about your data... e.g., 'What are the top performing products this month?'"
              className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-md resize-none focus:ring-primary focus:border-primary"
              rows={3}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!query.trim() || isLoading}
              className="absolute bottom-3 right-3 p-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </div>
        </form>

        {/* Sample Questions */}
        <div className="mt-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Try asking:</p>
          <div className="flex flex-wrap gap-2">
            {sampleQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => setQuery(question)}
                className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
                disabled={isLoading}
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Query History */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">Recent Insights</h3>
        {state.queries.length === 0 ? (
          <div className="text-center py-8">
            <Brain className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No queries yet. Start by asking a question about your data!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {state.queries.slice().reverse().map((queryItem, index) => (
              <QueryCard key={queryItem.queryId} query={queryItem} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function QueryCard({ query }) {
  return (
    <div className="border border-gray-200 rounded-md p-4 space-y-3">
      <div className="flex items-start space-x-3">
        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
          <MessageSquare className="w-4 h-4 text-primary" />
        </div>
        <div className="flex-1">
          <p className="font-medium text-gray-900 mb-2">{query.question}</p>
          <div className="bg-gray-50 rounded-md p-3">
            <p className="text-sm text-gray-700 leading-relaxed">{query.answer}</p>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {new Date(query.timestamp).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}