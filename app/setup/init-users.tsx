'use client';

import { initTestUsers } from '@/scripts/init-test-users';

export default function InitUsers() {
  const handleInitUsers = async () => {
    try {
      await initTestUsers();
      alert('테스트 사용자 계정이 생성되었습니다!');
    } catch (error) {
      console.error('사용자 계정 생성 실패:', error);
      alert('계정 생성에 실패했습니다. 콘솔을 확인해주세요.');
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">초기 설정</h1>
      <button 
        onClick={handleInitUsers}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        테스트 사용자 계정 생성
      </button>
    </div>
  );
}