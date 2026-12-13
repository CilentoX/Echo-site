import type { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
 const filePath = path.join(process.cwd(), 'public', 'releases', 'latest.json');
 try {
 const data = fs.readFileSync(filePath, 'utf-8');
 res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
 res.setHeader('Content-Type', 'application/json');
 res.status(200).send(data);
 } catch {
 res.status(404).json({ error: 'latest.json not found' });
 }
}