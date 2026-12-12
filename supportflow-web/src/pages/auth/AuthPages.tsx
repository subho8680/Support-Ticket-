import { Alert, Button, Form, Input, message } from 'antd'
import { ArrowRight, CheckCircle2, Eye, EyeOff, Headphones, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi } from '../../api/authApi'
import { useAuthStore } from '../../store/authStore'
import type { Role } from '../../types'

const redirect: Record<Role, string> = { USER: '/dashboard', AGENT: '/dashboard', ADMIN: '/dashboard' }

function AuthFrame({ children, register = false }: { children: React.ReactNode; register?: boolean }) {
  return <div className="auth-page"><section className="auth-aside"><div className="brand inverse"><span><Headphones size={22} /></span><b>SupportFlow</b></div><div className="auth-aside-copy"><span className="eyebrow">CALMER SUPPORT, FASTER RESOLUTIONS</span><h1>Every request deserves a clear path forward.</h1><p>SupportFlow brings the conversation, context, and resolution together in one beautifully simple place.</p><div className="testimonial"><CheckCircle2 size={18} /><span>Designed for thoughtful support teams and their customers.</span></div></div><div className="orb orb-one" /><div className="orb orb-two" /></section><section className="auth-content">{children}<p className="auth-switch">{register ? 'Already have an account?' : 'New to SupportFlow?'} <Link to={register ? '/login' : '/register'}>{register ? 'Sign in' : 'Create an account'}</Link></p></section></div>
}

export function LoginPage() {
  const [form] = Form.useForm()
  const navigate = useNavigate()
  const setSession = useAuthStore((state) => state.setSession)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  return <AuthFrame><div className="auth-form"><span className="eyebrow purple">WELCOME BACK</span><h2>Sign in to SupportFlow</h2><p>Enter your details to continue to your workspace.</p>{error && <Alert type="error" message={error} showIcon closable onClose={() => setError('')} />}<Form form={form} layout="vertical" onFinish={async (values) => { setError(''); setSubmitting(true); try { const session = await authApi.login(values.email, values.password); setSession(session); navigate(redirect[session.user.role]) } catch (exception) { setError(exception instanceof Error ? exception.message : 'Unable to sign in.') } finally { setSubmitting(false) } }}><Form.Item label="Email address" name="email" rules={[{ required: true, type: 'email', message: 'Enter a valid email' }]}><Input prefix={<Mail size={17} />} placeholder="you@company.com" size="large" /></Form.Item><Form.Item label="Password" name="password" rules={[{ required: true, message: 'Enter your password' }]}><Input.Password prefix={<LockKeyhole size={17} />} iconRender={(visible) => visible ? <Eye size={17} /> : <EyeOff size={17} />} placeholder="Enter your password" size="large" /></Form.Item><Button className="primary-button" htmlType="submit" type="primary" size="large" block loading={submitting}>Sign in <ArrowRight size={17} /></Button></Form></div></AuthFrame>
}

export function RegisterPage() {
  const [form] = Form.useForm()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  return <AuthFrame register><div className="auth-form"><span className="eyebrow purple">GET STARTED</span><h2>Create your account</h2><p>Start managing your support requests with clarity.</p><Form form={form} layout="vertical" onFinish={async (values) => { setSubmitting(true); try { await authApi.register(values.name, values.email, values.password); message.success('Your account has been created. Please sign in.'); navigate('/login') } catch (exception) { message.error(exception instanceof Error ? exception.message : 'Unable to create account.') } finally { setSubmitting(false) } }}><Form.Item name="name" label="Full name" rules={[{ required: true, message: 'Enter your name' }]}><Input prefix={<UserRound size={17} />} placeholder="Your name" size="large" /></Form.Item><Form.Item label="Email address" name="email" rules={[{ required: true, type: 'email', message: 'Enter a valid email' }]}><Input prefix={<Mail size={17} />} placeholder="you@company.com" size="large" /></Form.Item><Form.Item label="Password" name="password" rules={[{ required: true, min: 8, message: 'Use at least 8 characters' }]}><Input.Password prefix={<LockKeyhole size={17} />} placeholder="Create a password" size="large" /></Form.Item><Button className="primary-button" htmlType="submit" type="primary" size="large" block loading={submitting}>Create account <ArrowRight size={17} /></Button></Form></div></AuthFrame>
}
