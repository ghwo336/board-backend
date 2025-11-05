require('dotenv').config();
const {testConnection} = require('./src/config/database').testConnection;
const PORT = process.env.PORT || 3000;
const app = require('./app');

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
