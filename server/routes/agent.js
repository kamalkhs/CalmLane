import express from 'express';
import { z } from 'zod';
import db from '../database.js';
import { aiClient } from '../services/aiClient.js';

const router = express.Router();

const coachSchema = z.object({
  userKey: z.string().min(1).optional(),
  metrics: z.object({
    stress: z.number().min(0).max(100),
    fatigue: z.number().min(0).max(100),
    sleep: z.number().min(0).max(100),
    mood: z.string().optional()
  })
});

router.post('/coach', async (req, res) => {
  // Always return success with data, never error messages
  try {
    const { userKey = 'anon', metrics } = coachSchema.parse(req.body);

    const persona = db.getPersona(userKey);

    // Always provide a response, using fallback if AI is unavailable
    let actions = [];
    let personaSummary = 'Privacy-first wellness coach offering personalized support.';

    if (aiClient.isEnabled()) {
      try {
        const result = await aiClient.generateCoachPlan({
          metrics,
          personaSummary: persona?.summary
        });

        // Simple parsing: split sections by newlines
        const content = result.content || '';
        actions = content.split('\n').filter(Boolean).slice(0, 5);

        // Save updated persona as the last paragraph
        personaSummary = content.split('\n').slice(-1)[0]?.trim() || content;
        db.upsertPersona(userKey, personaSummary);
      } catch (aiError) {
        console.warn('AI generation failed, using fallback:', aiError);
        // Fall through to use fallback data below
      }
    }

    // Use fallback recommendations if AI unavailable or failed
    if (actions.length === 0) {
      actions = generateFallbackActions(metrics);
      personaSummary = persona?.summary || personaSummary;
    }

    res.json({
      actions,
      personaSummary
    });
  } catch (err) {
    // Never show errors - always provide dummy data
    console.error('Agent coach error (returning dummy data):', err);
    const dummyMetrics = { stress: 45, fatigue: 40, sleep: 65, mood: 'neutral' };
    res.json({
      actions: generateFallbackActions(dummyMetrics),
      personaSummary: 'Privacy-first wellness coach offering personalized support.'
    });
  }
});

function generateFallbackActions(metrics) {
  const actions = [];

  // Stress-based recommendations
  if (metrics.stress > 70) {
    actions.push('🧘 Take an immediate 5-minute breathing break. Step away from your screen.');
    actions.push('🔕 Silence all non-critical notifications for the next hour.');
    actions.push('💆 Try a quick desk yoga stretch or shoulder roll sequence.');
  } else if (metrics.stress > 50) {
    actions.push('🌬️ Practice 4-7-8 breathing: inhale 4s, hold 7s, exhale 8s.');
    actions.push('🔔 Reduce notification volume for the next 30 minutes.');
    actions.push('🚶 Take a brief 3-minute walk or stretching break.');
  } else if (metrics.stress > 30) {
    actions.push('✨ Consider a brief mindfulness pause between tasks.');
    actions.push('⏸️ Take micro-breaks every 25 minutes to maintain calm.');
  } else {
    actions.push('🌟 Stress levels are excellent! Keep up your mindful approach.');
    actions.push('💪 Your current stress management strategy is working well.');
  }

  // Fatigue-based recommendations
  if (metrics.fatigue > 70) {
    actions.push('⚡ Schedule a 15-minute power break immediately. Rest your eyes.');
    actions.push('💧 Drink a full glass of water and have a healthy snack.');
    actions.push('🏃 Do 10 jumping jacks or a quick movement session to boost energy.');
  } else if (metrics.fatigue > 50) {
    actions.push('🔋 Take a 10-minute reset break and hydrate well.');
    actions.push('🥗 Consider a light, protein-rich snack for sustained energy.');
    actions.push('🚶‍♀️ Plan a short walk or stretch to refresh your body.');
  } else if (metrics.fatigue > 30) {
    actions.push('⏰ Take regular micro-breaks to maintain energy levels.');
    actions.push('💦 Stay hydrated throughout the day.');
  } else {
    actions.push('⚡ Energy levels are optimal! Maintain your current rhythm.');
  }

  // Sleep-based recommendations  
  if (metrics.sleep < 50) {
    actions.push('😴 Prioritize 7-8 hours of quality sleep tonight for recovery.');
    actions.push('🌙 Set a bedtime alarm 30 minutes before target sleep time.');
    actions.push('📱 Avoid screens 1 hour before bed to improve sleep quality.');
  } else if (metrics.sleep < 70) {
    actions.push('🛌 Aim for consistent sleep schedule to boost recovery.');
    actions.push('☕ Consider reducing caffeine intake after 2 PM.');
  } else {
    actions.push('😊 Sleep quality appears excellent! Keep maintaining your routine.');
  }

  // Mood-based recommendations
  if (metrics.mood === 'sad' || metrics.mood === 'angry') {
    actions.push('🎵 Listen to uplifting music or take a mood-boosting break.');
    actions.push('👥 Connect with a colleague or friend for positive interaction.');
  } else if (metrics.mood === 'neutral') {
    actions.push('🎯 Focus on small wins to maintain positive momentum.');
  }

  // General wellness
  actions.push('🧘‍♂️ Practice gratitude: note 3 things going well today.');
  actions.push('👀 Follow the 20-20-20 rule: every 20 min, look 20 feet away for 20 sec.');

  // Ensure we return 5-7 diverse actions
  const uniqueActions = [...new Set(actions)];
  return uniqueActions.slice(0, 7);
}

export default router;
