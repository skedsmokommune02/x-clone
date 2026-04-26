export default function TweetList({ tweets }) {
  if (tweets.length === 0) {
    return <p className="no-tweets">まだ投稿がないで〜</p>
  }

  return (
    <div className="tweet-list">
      {tweets.map((tweet) => (
        <div key={tweet.id} className="tweet-card">
          <div className="tweet-header">
            <div className="avatar">{tweet.user_email[0].toUpperCase()}</div>
            <div className="tweet-meta">
              <span className="tweet-user">{tweet.user_email}</span>
              <span className="tweet-date">
                {new Date(tweet.created_at).toLocaleString('ja-JP')}
              </span>
            </div>
          </div>
          <p className="tweet-content">{tweet.content}</p>
        </div>
      ))}
    </div>
  )
}
