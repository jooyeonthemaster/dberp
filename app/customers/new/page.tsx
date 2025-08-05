'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '@/hooks/useAuth';

import { CUSTOMER_STATUS, MEDIA_TYPES, POPULAR_CAR_MODELS } from '@/constants';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, Save, UserPlus } from 'lucide-react';
import Link from 'next/link';

const customerSchema = z.object({
  name: z.string().min(2, '고객명은 2자 이상 입력해주세요'),
  phone: z.string().regex(/^01[0-9]-[0-9]{4}-[0-9]{4}$/, '올바른 휴대폰 번호 형식이 아닙니다 (예: 010-1234-5678)'),
  desiredCarModel: z.string().min(1, '희망 차종을 선택해주세요'),
  mediaType: z.enum(['VIDEO', 'HYUNDAI', 'OTHER'], {
    message: '매체를 선택해주세요',
  }),
  status: z.enum(['WAITING', 'PROSPECT', 'CONSULTING', 'CONTRACTING', 'CONTRACTED', 'BAD', 'ABSENT'] as const),
  notes: z.string().optional(),
});

type CustomerFormData = z.infer<typeof customerSchema>;

export default function NewCustomerPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const form = useForm<CustomerFormData>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      name: '',
      phone: '',
      desiredCarModel: '',
      mediaType: 'OTHER',
      status: 'WAITING',
      notes: '',
    },
  });

  const onSubmit = async (data: CustomerFormData) => {
    setIsLoading(true);
    setError('');

    try {
      // TODO: Firebase에 고객 정보 저장
      console.log('Creating customer:', data);
      
      // 임시 딜레이
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 성공 시 고객 목록으로 이동
      router.push('/customers');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : '고객 등록 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 7) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    form.setValue('phone', formatted);
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/customers">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <UserPlus className="h-7 w-7" />
            신규 고객 등록
          </h1>
          <p className="text-gray-600 mt-1">
            새로운 고객 정보를 등록합니다
          </p>
        </div>
      </div>

      {/* 폼 */}
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>고객 정보</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 고객명 */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>고객명 *</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="고객명을 입력하세요" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* 연락처 */}
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>연락처 *</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="010-1234-5678" 
                          {...field}
                          onChange={handlePhoneChange}
                          maxLength={13}
                        />
                      </FormControl>
                      <FormDescription>
                        하이픈(-)을 포함하여 입력해주세요
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* 희망 차종 */}
              <FormField
                control={form.control}
                name="desiredCarModel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>희망 차종 *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="희망하는 차종을 선택하세요" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {POPULAR_CAR_MODELS.map((model) => (
                          <SelectItem key={model} value={model}>
                            {model}
                          </SelectItem>
                        ))}
                        <SelectItem value="기타">기타 (직접 입력)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 기타 차종 직접 입력 */}
              {form.watch('desiredCarModel') === '기타' && (
                <FormField
                  control={form.control}
                  name="desiredCarModel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>차종 직접 입력</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="차종을 직접 입력하세요" 
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 매체 */}
                <FormField
                  control={form.control}
                  name="mediaType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>매체 *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.entries(MEDIA_TYPES).map(([key, label]) => (
                            <SelectItem key={key} value={key}>
                              {label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* 초기 상태 */}
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>초기 상태</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.entries(CUSTOMER_STATUS).map(([key, label]) => (
                            <SelectItem key={key} value={key}>
                              {label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        일반적으로 &apos;대기&apos; 상태로 등록됩니다
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* 메모 */}
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>메모</FormLabel>
                    <FormControl>
                      <textarea
                        className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="고객에 대한 추가 정보나 특이사항을 입력하세요"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      상담 내용, 관심도, 특이사항 등을 기록하세요
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 등록자 정보 */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>등록자:</strong> {user?.name} ({user?.teamName || '팀 미지정'})
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  등록 후 자동으로 본인에게 배정됩니다
                </p>
              </div>

              {/* 버튼 */}
              <div className="flex gap-4">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                      등록 중...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      고객 등록
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  asChild
                  disabled={isLoading}
                >
                  <Link href="/customers">취소</Link>
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}