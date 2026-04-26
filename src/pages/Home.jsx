import { useState } from 'react'
import TweetForm from '../components/TweetForm'
import TweetList from '../components/TweetList'

export default function Home({ user, onLogout }) {
  const [tweets, setTweets] = useState([])

  const handleTweetPosted = (content) => {
    setTweets([
      { id: Date.now(), content, user_email: user.email, created_at: new Date().toISOString() },
      ...tweets,
    ])
  }

  return (
    <div className="home-container">
      <header className="header">
        <div className="header-logo">𝕏</div>
        <div className="header-right">
          <span className="user-email">{user.email}</span>
          <button className="logout-btn" onClick={onLogout}>ログアウト</button>
        </div>
      </header>
      <main className="main-content">
        <TweetForm user={user} onTweetPosted={handleTweetPosted} />
        <TweetList tweets={tweets} />
      </main>
    </div>
  )
}
