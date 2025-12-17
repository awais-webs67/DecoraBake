import { Request, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Settings } from '../entities/Settings';
import axios from 'axios';

const settingsRepository = AppDataSource.getRepository(Settings);

export const getAllSettings = async (req: Request, res: Response) => {
  try {
    const { category } = req.query;

    const queryBuilder = settingsRepository.createQueryBuilder('settings');

    if (category) {
      queryBuilder.where('settings.category = :category', { category });
    }

    const settings = await queryBuilder.getMany();

    // Convert to key-value object
    const settingsObj: any = {};
    settings.forEach(setting => {
      settingsObj[setting.key] = setting.value;
    });

    res.json(settingsObj);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getSetting = async (req: Request, res: Response) => {
  try {
    const { key } = req.params;
    
    const setting = await settingsRepository.findOne({ where: { key } });

    if (!setting) {
      return res.status(404).json({ error: 'Setting not found' });
    }

    res.json({ key: setting.key, value: setting.value });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateSetting = async (req: Request, res: Response) => {
  try {
    const { key } = req.params;
    const { value, category } = req.body;

    let setting = await settingsRepository.findOne({ where: { key } });

    if (setting) {
      setting.value = value;
      if (category) setting.category = category;
      await settingsRepository.save(setting);
    } else {
      setting = settingsRepository.create({ key, value, category });
      await settingsRepository.save(setting);
    }

    res.json(setting);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteSetting = async (req: Request, res: Response) => {
  try {
    const { key } = req.params;
    
    const setting = await settingsRepository.findOne({ where: { key } });

    if (!setting) {
      return res.status(404).json({ error: 'Setting not found' });
    }

    await settingsRepository.delete({ key });
    res.json({ message: 'Setting deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const testGeminiAPI = async (req: Request, res: Response) => {
  try {
    const { apiKey } = req.body;

    if (!apiKey) {
      return res.status(400).json({ error: 'API key is required' });
    }

    // Test Gemini API
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
      {
        contents: [{
          parts: [{
            text: "Hello, this is a test."
          }]
        }]
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    if (response.data && response.data.candidates) {
      res.json({ success: true, message: 'Gemini API is working correctly' });
    } else {
      res.status(400).json({ success: false, error: 'Invalid API response' });
    }
  } catch (error: any) {
    res.status(400).json({ 
      success: false, 
      error: error.response?.data?.error?.message || error.message 
    });
  }
};

export const testPaymentGateway = async (req: Request, res: Response) => {
  try {
    const { gateway, apiKey } = req.body;

    if (!gateway || !apiKey) {
      return res.status(400).json({ error: 'Gateway and API key are required' });
    }

    // This is a placeholder - in production, implement actual gateway testing
    // For Stripe: Use Stripe API to verify the key
    // For PayPal: Use PayPal API to verify credentials

    res.json({ 
      success: true, 
      message: `${gateway} connection test successful`,
      note: 'Implement actual gateway testing in production'
    });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};
