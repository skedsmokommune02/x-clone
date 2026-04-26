import { useState } from 'react'

export default function TweetForm({ user, onTweetPosted }) {
  const [content, setContent] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!content.trim()) return
    onTweetPosted(content.trim())
    setContent('')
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
            <button type="submit" disabled={!content.trim()}>ポスト</button>
          </div>
        </div>
      </div>
    </form>
  )
}
