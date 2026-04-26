import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import TweetForm from '../components/TweetForm'
import TweetList from '../components/TweetList'

export default function Home({ user }) {
  const [tweets, setTweets] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchTweets = async () => {
    const { data } = await supabase
      .from('tweets')
      .select('*')
      .order('created_at', { ascending: false })
    setTweets(data || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchTweets()

    const channel = supabase
      .channel('tweets')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'tweets' }, () => {
        fetchTweets()
      })
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <div className="home-container">
      <header className="header">
        <div className="header-logo">𝕏</div>
        <div className="header-right">
          <span className="user-email">{user.email}</span>
          <button className="logout-btn" onClick={handleLogout}>ログアウト</button>
        </div>
      </header>
      <main className="main-content">
        <TweetForm user={user} onTweetPosted={fetchTweets} />
        {loading ? (
          <p className="loading">読み込み中...</p>
        ) : (
          <TweetList tweets={tweets} />
        )}
      </main>
    </div>
  )
}
