import Sentiment from 'sentiment';

const sentiment = new Sentiment();

export const analyzeSentiment = (text: string) => {
  const result = sentiment.analyze(text);
  
  return {
    score: result.score,
    comparative: result.comparative,
    positive: result.positive,
    negative: result.negative
  };
};