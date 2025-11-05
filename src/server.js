require('dotenv').config();
const express = require('express');
const cors = require('cors');
const {testConnection} = require('./config/database');
const PORT = process.env.PORT || 3000;

const app = express();

app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// JSON 파싱 미들웨어
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// 라우트 연결
const boardRoutes = require('./routes/boardRoutes');
app.use('/api/posts', boardRoutes);

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '게시판 API 서버가 정상적으로 실행 중입니다.',
    version: '1.0.0',
  });
});

const startServer = async () => {
  try {
    console.log('데이터베이스 연결 테스트 중 ....');
    const isConnected = await testConnection();
    if (!isConnected) {
      console.error('데이터 베이스 연결 실패');
      process.exit(1);
    }

    app.listen(PORT, () => {
      console.log('='.repeat(50));
      console.log(`서버가 포트 ${PORT} 에서 시작되었습니다.`);
      console.log(`환경: ${process.env.NODE_ENV || 'development'}`);
      console.log(`URL: http://localhost:${PORT}`);
      console.log(`API 문서: http://localhost:${PORT}/api/posts`);
      console.log('='.repeat(50));
    });
  } catch (error) {
    console.error('서버 시작 중 오류 발생:', error);
    process.exit(1);
  }
};

startServer();
