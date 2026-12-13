// จุดเข้า serverless ของ Vercel: ส่งทุก request ที่ขึ้นต้นด้วย /api ให้ Express app เดิม
import app from '../server/src/app.js';

export default app;
