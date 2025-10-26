
import { Injectable } from '@angular/core';
import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import { Observation } from '../models/fhir.model';

@Injectable({ providedIn: 'root' })
export class GeminiService {
  private ai: GoogleGenAI | null = null;

  constructor() {
    // This assumes process.env.API_KEY is available in the execution environment.
    // Do not hardcode API keys.
    const apiKey = (process.env as any).API_KEY;
    if (apiKey) {
      this.ai = new GoogleGenAI({ apiKey });
    } else {
      console.error("API_KEY environment variable not set. GeminiService will not function.");
    }
  }

  formatObservationsForPrompt(observations: Observation[]): string {
    return observations.map(obs => {
      let valueStr = '';
      if (obs.valueQuantity) {
        valueStr = `${obs.valueQuantity.value} ${obs.valueQuantity.unit}`;
      } else if (obs.component && obs.component.length > 0) {
        valueStr = obs.component.map(c => `${c.code.text}: ${c.valueQuantity.value} ${c.valueQuantity.unit}`).join(', ');
      } else {
        valueStr = 'N/A';
      }
      const date = new Date(obs.effectiveDateTime).toLocaleDateString();
      return `- ${date}: ${obs.code.text} - ${valueStr}`;
    }).join('\n');
  }

  async generateHealthSummary(observations: Observation[]): Promise<string> {
    if (!this.ai) {
      return Promise.reject(new Error("Gemini API key not configured. Cannot generate summary."));
    }
    
    const formattedObservations = this.formatObservationsForPrompt(observations);
    const prompt = `
      As a clinical assistant, summarize the following recent patient observations in a clear, concise paragraph for a clinical administrator. 
      Focus on the key metrics and their values. Do not provide medical advice.

      Observations:
      ${formattedObservations}
    `;

    try {
      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });
      return response.text;
    } catch (error) {
      console.error("Error generating content with Gemini:", error);
      throw new Error("Failed to generate health summary. Please check the console for details.");
    }
  }
}
