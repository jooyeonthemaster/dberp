'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useNotificationStore } from '@/stores/notificationStore';
import { Notification, NotificationType } from '@/types';
import { NOTIFICATION_TYPES } from '@/constants';
import { formatRelativeTime } from '@/utils/format';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import {
  Bell,
  MoreHorizontal,
  Check,
  CheckCheck,
  Trash2,
  Filter,
  Settings,
  Database,
  Megaphone,
  Calendar,
  Users,
  TrendingUp
} from 'lucide-react';

// 임시 알림 데이터
const sampleNotifications: Notification[] = [
  {
    id: '1',
    type: 'DB_DISTRIBUTION',
    title: '새로운 고객 DB가 분배되었습니다',
    content: '김철수님 외 5명의 고객이 귀하에게 배정되었습니다.',
    targetUserId: 'user1',
    isGlobal: false,
    isRead: false,
    createdBy: 'ceo1',
    createdByName: 'CEO 관리자',
    createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30분 전
  },
  {
    id: '2',
    type: 'ANNOUNCEMENT',
    title: '1월 영업 목표 달성 현황',
    content: '현재 팀 목표 대비 85% 달성하였습니다. 모든 팀원들의 노고에 감사드립니다.',
    isGlobal: true,
    isRead: false,
    createdBy: 'leader1',
    createdByName: '영업팀장',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2시간 전
  },
  {
    id: '3',
    type: 'SCHEDULE_REMINDER',
    title: '오늘 오후 상담 일정 알림',
    content: '오후 2시 김철수님과 BMW X5 상담 일정이 있습니다.',
    targetUserId: 'user1',
    isGlobal: false,
    isRead: true,
    createdBy: 'system',
    createdByName: '시스템',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4시간 전
    readAt: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3시간 전 읽음
  },
  {
    id: '4',
    type: 'DB_DISTRIBUTION',
    title: '불량 DB 수거 완료',
    content: '연락 불가능한 15건의 DB가 일괄 수거되었습니다.',
    isGlobal: true,
    isRead: true,
    createdBy: 'ceo1',
    createdByName: 'CEO 관리자',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1일 전
    readAt: new Date(Date.now() - 20 * 60 * 60 * 1000),
  },
];

const getNotificationIcon = (type: NotificationType) => {
  switch (type) {
    case 'DB_DISTRIBUTION':
      return Database;
    case 'ANNOUNCEMENT':
      return Megaphone;
    case 'SCHEDULE_REMINDER':
      return Calendar;
    default:
      return Bell;
  }
};

const getNotificationColor = (type: NotificationType) => {
  switch (type) {
    case 'DB_DISTRIBUTION':
      return 'blue';
    case 'ANNOUNCEMENT':
      return 'green';
    case 'SCHEDULE_REMINDER':
      return 'orange';
    default:
      return 'gray';
  }
};

export default function NotificationsPage() {
  const { user } = useAuth();
  const { notifications, setNotifications, markAsRead, markAllAsRead, removeNotification } = useNotificationStore();
  const [filter, setFilter] = useState<'all' | 'unread' | NotificationType>('all');

  useEffect(() => {
    setNotifications(sampleNotifications);
  }, [setNotifications]);

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.isRead;
    return notification.type === filter;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleMarkAsRead = (id: string) => {
    markAsRead(id);
  };

  const handleMarkAllAsRead = () => {
    markAllAsRead();
  };

  const handleDelete = (id: string) => {
    removeNotification(id);
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Bell className="h-7 w-7" />
            알림 센터
          </h1>
          <p className="text-gray-600 mt-1">
            시스템 알림과 공지사항을 확인하세요
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2">
                {unreadCount}개 읽지 않음
              </Badge>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button 
              variant="outline" 
              onClick={handleMarkAllAsRead}
              className="flex items-center gap-2"
            >
              <CheckCheck className="h-4 w-4" />
              모두 읽음 처리
            </Button>
          )}
          <Button variant="outline" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            알림 설정
          </Button>
        </div>
      </div>

      {/* 통계 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">전체 알림</p>
                <p className="text-xl font-bold">{notifications.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">읽지 않음</p>
                <p className="text-xl font-bold text-red-600">{unreadCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">DB 관련</p>
                <p className="text-xl font-bold">
                  {notifications.filter(n => n.type === 'DB_DISTRIBUTION').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">공지사항</p>
                <p className="text-xl font-bold">
                  {notifications.filter(n => n.type === 'ANNOUNCEMENT').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 필터 버튼 */}
      <div className="flex flex-wrap gap-2">
        <Button 
          variant={filter === 'all' ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setFilter('all')}
        >
          전체
        </Button>
        <Button 
          variant={filter === 'unread' ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setFilter('unread')}
        >
          읽지 않음 ({unreadCount})
        </Button>
        {Object.entries(NOTIFICATION_TYPES).map(([key, label]) => (
          <Button 
            key={key}
            variant={filter === key ? 'default' : 'outline'} 
            size="sm"
            onClick={() => setFilter(key as NotificationType)}
          >
            {label} ({notifications.filter(n => n.type === key).length})
          </Button>
        ))}
      </div>

      {/* 알림 목록 */}
      <div className="space-y-4">
        {filteredNotifications.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">표시할 알림이 없습니다.</p>
            </CardContent>
          </Card>
        ) : (
          filteredNotifications.map((notification) => {
            const Icon = getNotificationIcon(notification.type);
            const color = getNotificationColor(notification.type);
            
            return (
              <Card 
                key={notification.id} 
                className={`${!notification.isRead ? 'ring-2 ring-blue-100 bg-blue-50/30' : ''} hover:shadow-md transition-shadow`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    {/* 아이콘 */}
                    <div className={`p-2 rounded-full bg-${color}-100 flex-shrink-0`}>
                      <Icon className={`h-5 w-5 text-${color}-600`} />
                    </div>

                    {/* 내용 */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className={`font-semibold ${!notification.isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                              {notification.title}
                            </h3>
                            {!notification.isRead && (
                              <div className="w-2 h-2 bg-blue-600 rounded-full" />
                            )}
                          </div>
                          <p className="text-gray-600 text-sm mb-2">
                            {notification.content}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>{formatRelativeTime(notification.createdAt)}</span>
                            <span>•</span>
                            <span>{notification.createdByName}</span>
                            {notification.isGlobal && (
                              <>
                                <span>•</span>
                                <Badge variant="outline" className="text-xs">
                                  전체 공지
                                </Badge>
                              </>
                            )}
                            <Badge variant="outline" className="text-xs">
                              {NOTIFICATION_TYPES[notification.type]}
                            </Badge>
                          </div>
                        </div>

                        {/* 액션 버튼 */}
                        <div className="flex items-center gap-1">
                          {!notification.isRead && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleMarkAsRead(notification.id)}
                              className="h-8 w-8 p-0"
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                          )}
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>작업</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              {!notification.isRead && (
                                <DropdownMenuItem 
                                  onClick={() => handleMarkAsRead(notification.id)}
                                >
                                  <Check className="h-4 w-4 mr-2" />
                                  읽음 처리
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem 
                                onClick={() => handleDelete(notification.id)}
                                className="text-red-600"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                삭제
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}