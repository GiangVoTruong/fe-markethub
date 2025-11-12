import {
  FacebookOutlined,
  GoogleOutlined,
  LockOutlined,
  UserOutlined,
} from '@ant-design/icons'
import {
  Button,
  Card,
  Checkbox,
  Divider,
  Form,
  Input,
  Typography,
  message,
} from 'antd'
import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import type { LoginDTO } from '../dto/login.dto'
import { useLogin } from '../hook/useLogin'

const { Title, Text, Paragraph } = Typography

export const LoginComponent = () => {
  const [loading, setLoading] = useState(false)
  const { mutateAsync, isPending } = useLogin()
  const navigate = useNavigate()

  const handleFinish = async (values: LoginDTO) => {
    setLoading(true)
    try {
      const res = await mutateAsync(values)
      const token = res?.data?.accessToken ?? res?.accessToken
      if (token) {
        sessionStorage.setItem('accessToken', token)
        navigate('/')
        message.success('Đăng nhập thành công')
      } else {
        message.warning('Không nhận được token. Vui lòng thử lại.')
      }
    } catch {
      message.error('Đăng nhập thất bại. Vui lòng kiểm tra thông tin.')
    } finally {
      setLoading(false)
    }
  }

  const handleFinishFailed = () => {
    message.warning('Vui lòng kiểm tra lại thông tin đăng nhập.')
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br">
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-12 sm:px-8">
        <Card className="w-full max-w-[480px] rounded-3xl border border-black/5 bg-white/80 backdrop-blur-xl shadow-[0_18px_60px_rgba(24,144,255,0.18),0_10px_28px_rgba(15,23,42,0.08)]">
          <div className="flex flex-col gap-6 px-8 py-10 sm:px-10">
            <div className="text-center">
              <div className="mx-auto mb-3 flex items-center justify-center gap-3">
                <Title
                  level={3}
                  className="m-0 text-[28px] font-bold text-slate-900"
                >
                  <span className="bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                    MarketHub
                  </span>
                </Title>
              </div>
              <Paragraph className="m-0 text-slate-500">
                Chào mừng trở lại — đăng nhập để tiếp tục mua sắm
              </Paragraph>
            </div>

            <Form
              layout="vertical"
              requiredMark={false}
              onFinish={handleFinish}
              onFinishFailed={handleFinishFailed}
              className="flex flex-col gap-5"
            >
              <Form.Item
                label="Tên đăng nhập"
                name="username"
                rules={[{ required: true, message: 'Vui lòng nhập email' }]}
                className="!mb-0"
              >
                <Input
                  size="large"
                  prefix={<UserOutlined className="text-slate-300" />}
                  placeholder="Nhập username của bạn"
                  autoComplete="username"
                  allowClear
                  className="!rounded-xl !border-slate-200 !py-2.5 hover:!border-slate-300 focus:!border-blue-500 focus:!shadow-[0_0_0_2px_rgba(24,144,255,0.15)]"
                />
              </Form.Item>

              <Form.Item
                label="Mật khẩu"
                name="password"
                rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
                className="!mb-0"
              >
                <Input.Password
                  size="large"
                  prefix={<LockOutlined className="text-slate-300" />}
                  placeholder="Nhập mật khẩu"
                  autoComplete="current-password"
                  className="!rounded-xl !border-slate-200 !py-2.5 hover:!border-slate-300 focus:!border-blue-500 focus:!shadow-[0_0_0_2px_rgba(24,144,255,0.15)]"
                />
              </Form.Item>

              <Form.Item valuePropName="checked" className="!mb-0">
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <Checkbox>Ghi nhớ đăng nhập</Checkbox>
                  <Link
                    to="/forgot-password"
                    className="font-medium text-blue-500 transition hover:text-blue-600"
                  >
                    Quên mật khẩu?
                  </Link>
                </div>
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={loading || isPending}
                className="h-11 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold shadow-[0_8px_18px_rgba(24,144,255,0.25)] transition hover:from-blue-600 hover:to-purple-600"
              >
                Đăng nhập
              </Button>
            </Form>

            <Divider plain className="!my-0 text-slate-400">
              hoặc
            </Divider>

            <div className="flex flex-col gap-3">
              <Button
                icon={<GoogleOutlined className="text-[#db4437]" />}
                size="large"
                block
                className="h-11 rounded-xl border border-slate-200 text-slate-600 transition hover:border-slate-300 hover:text-slate-700"
              >
                Đăng nhập với Google
              </Button>
              <Button
                icon={<FacebookOutlined className="text-[#1777f2]" />}
                size="large"
                block
                className="h-11 rounded-xl border border-slate-200 text-slate-600 transition hover:border-slate-300 hover:text-slate-700"
              >
                Đăng nhập với Facebook
              </Button>
            </div>

            <Text className="text-center text-slate-500">
              Chưa có tài khoản?{' '}
              <Link
                to="/register"
                className="font-semibold text-blue-500 transition hover:text-blue-600"
              >
                Đăng ký ngay
              </Link>
            </Text>
          </div>
        </Card>
      </div>
    </div>
  )
}
