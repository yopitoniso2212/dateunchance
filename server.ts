import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { analyzeText } from './analysis/textAnalysis';
import { analyzeData } from './analysis/dataAnalysis';
import { analyzeSentiment } from './analysis/sentimentAnalysis';
import { analyzeTuazarData } from './analysis/tuazarAnalysis';
import { AnalysisRequest, AnalysisResult, AnalysisType } from './types';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Endpoint de análisis
app.post('/api/analyze', (req: Request, res: Response) => {
  try {
    const { type, data }: AnalysisRequest = req.body;
    let result: any;

    switch (type) {
      case 'text-word-count':
      case 'text-character-count':
        if (typeof data !== 'string') {
          throw new Error('Datos inválidos: se esperaba una cadena de texto');
        }
        result = analyzeText(type, data);
        break;

      case 'data-average':
      case 'data-sum':
        if (!Array.isArray(data)) {
          throw new Error('Datos inválidos: se esperaba un array de números');
        }
        result = analyzeData(type, data);
        break;

      case 'sentiment-analysis':
        if (typeof data !== 'string') {
          throw new Error('Datos inválidos: se esperaba una cadena de texto');
        }
        result = analyzeSentiment(data);
        break;

      default:
        throw new Error(`Tipo de análisis no soportado: ${type}`);
    }

    const response: AnalysisResult = {
      success: true,
      analysisType: type,
      result,
      timestamp: new Date()
    };

    res.json(response);
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error en el análisis'
    });
  }
});

app.get('/api/tuazar', async (req: Request, res: Response) => {
  try {
    const result = await analyzeTuazarData();
    res.json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/tuazar', async (req: Request, res: Response) => {
  try {
    const result = await analyzeTuazarData();
    res.json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/tuazar', async (req: Request, res: Response) => {
  try {
    const result = await analyzeTuazarData();
    res.json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});