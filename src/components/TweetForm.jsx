import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function TweetForm({ user, onTweetPosted }) {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!content.trim()) return
    setLoading(true)

    const { error } = await supabase.from('tweets').insert({
      content: content.trim(),
      user_id: user.id,
      user_email: user.email,
    })

    if (!error) {
      setContent('')
      onTweetPosted()
    }
    setLoading(false)
  }

  return (
    <form className="tweet-form" onSubmit={handleSubmit}>
      <div className="tweet-form-inner">
        <div className="avatar">{user.email[0].toUpperCase()}</div>
        <div className="tweet-input-area">
          <textarea
            placeholder="いまどうしてる？"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            maxLength={280}
            rows={3}
          />
          <div className="tweet-form-footer">
            <span className="char-count">{content.length} / 280</span>
            <button type="submit" disabled={loading || !content.trim()}>
              {loading ? '投稿中...' : 'ポスト'}
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
