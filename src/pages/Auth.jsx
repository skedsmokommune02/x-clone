import { useState } from 'react'

const MOCK_USERS = {}

export default function Auth({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLogin, setIsLogin] = useState(true)
  const [error, setError] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError(null)

    if (isLogin) {
      if (MOCK_USERS[email] && MOCK_USERS[email] === password) {
        onLogin({ email })
      } else {
        setError('メールアドレスかパスワードが違うで')
      }
    } else {
      if (MOCK_USERS[email]) {
        setError('このメールアドレスはすでに登録されてるで')
      } else {
        MOCK_USERS[email] = password
        onLogin({ email })
      }
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-logo">𝕏</div>
        <h2>{isLogin ? 'ログイン' : 'アカウント作成'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="メールアドレス"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="パスワード"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit">
            {isLogin ? 'ログイン' : '登録'}
          </button>
        </form>
        <p className="auth-switch">
          {isLogin ? 'アカウントがない？' : 'すでにアカウントがある？'}
          <button className="link-btn" onClick={() => { setIsLogin(!isLogin); setError(null) }}>
            {isLogin ? '新規登録' : 'ログイン'}
          </button>
        </p>
      </div>
    </div>
  )
}
