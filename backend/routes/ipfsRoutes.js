import express from 'express';
import multer from 'multer';
import pinataSDK from '@pinata/sdk';
import dotenv from 'dotenv';
import { Readable } from 'stream';

dotenv.config();

const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

// Initialize Pinata SDK
let pinata;
try {
  if (process.env.PINATA_JWT_TOKEN) {
    pinata = pinataSDK(process.env.PINATA_JWT_TOKEN);
  } else {
    console.warn('Pinata JWT token not found. IPFS uploads will not work.');
  }
} catch (error) {
  console.warn('Pinata SDK initialization failed. IPFS uploads will not work without PINATA_JWT_TOKEN.');
}

/**
 * @route   POST /api/ipfs/upload
 * @desc    Upload file to IPFS via Pinata
 * @access  Public
 */
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    if (!pinata) {
      return res.status(503).json({ 
        error: 'IPFS service not configured',
        message: 'Please set PINATA_JWT_TOKEN in environment variables'
      });
    }

    // Upload to Pinata
    const fileBuffer = req.file.buffer;
    const fileName = req.file.originalname;
    
    // Convert buffer to readable stream for Pinata
    const readableStreamForFile = Readable.from(fileBuffer);
    
    const options = {
      pinataMetadata: {
        name: fileName,
        keyvalues: {
          uploadedBy: req.body.uploadedBy || 'unknown',
          type: req.body.type || 'expense-proof'
        }
      }
    };
    
    const uploadResult = await pinata.pinFileToIPFS(readableStreamForFile, options);

    res.json({
      message: 'File uploaded to IPFS successfully',
      ipfsHash: uploadResult.IpfsHash,
      pinataUrl: `https://gateway.pinata.cloud/ipfs/${uploadResult.IpfsHash}`,
      fileName: fileName,
      fileSize: req.file.size
    });
  } catch (error) {
    console.error('IPFS upload error:', error);
    res.status(500).json({ 
      error: 'Failed to upload file to IPFS', 
      message: error.message 
    });
  }
});

/**
 * @route   POST /api/ipfs/upload-json
 * @desc    Upload JSON data to IPFS via Pinata
 * @access  Public
 */
router.post('/upload-json', async (req, res) => {
  try {
    const { data, name } = req.body;

    if (!data) {
      return res.status(400).json({ error: 'No data provided' });
    }

    if (!pinata) {
      return res.status(503).json({ 
        error: 'IPFS service not configured',
        message: 'Please set PINATA_JWT_TOKEN in environment variables'
      });
    }

    // Upload JSON to Pinata
    const options = {
      pinataMetadata: {
        name: name || 'data.json',
        keyvalues: {
          type: 'json-data'
        }
      }
    };
    
    const uploadResult = await pinata.pinJSONToIPFS(data, options);

    res.json({
      message: 'JSON data uploaded to IPFS successfully',
      ipfsHash: uploadResult.IpfsHash,
      pinataUrl: `https://gateway.pinata.cloud/ipfs/${uploadResult.IpfsHash}`
    });
  } catch (error) {
    console.error('IPFS JSON upload error:', error);
    res.status(500).json({ 
      error: 'Failed to upload JSON to IPFS', 
      message: error.message 
    });
  }
});

/**
 * @route   GET /api/ipfs/:ipfsHash
 * @desc    Get IPFS file info (returns gateway URL)
 * @access  Public
 */
router.get('/:ipfsHash', async (req, res) => {
  try {
    const { ipfsHash } = req.params;

    if (!ipfsHash) {
      return res.status(400).json({ error: 'IPFS hash is required' });
    }

    const gatewayUrl = process.env.PINATA_GATEWAY_URL 
      ? `https://${process.env.PINATA_GATEWAY_URL}/ipfs/${ipfsHash}`
      : `https://gateway.pinata.cloud/ipfs/${ipfsHash}`;

    res.json({
      ipfsHash,
      gatewayUrl,
      publicGatewayUrl: `https://ipfs.io/ipfs/${ipfsHash}`
    });
  } catch (error) {
    console.error('Get IPFS info error:', error);
    res.status(500).json({ 
      error: 'Failed to get IPFS info', 
      message: error.message 
    });
  }
});

export default router;

