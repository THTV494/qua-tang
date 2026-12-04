import { useCallback, useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { HistoryPage } from './components/HistoryPage'
import { Login } from './components/Login'
import { RecipientsPage } from './components/RecipientsPage'
import { SuggestPage } from './components/SuggestPage'
import { listGifts, listRecipients } from './lib/db'
import { isDemo, supabase } from './lib/supabase'
import type { GiftRecord, Recipient } from './lib/types'

type Tab = 'suggest' | 'people' | 'history'

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [ready, setReady] = useState(isDemo)
  const [tab, setTab] = useState<Tab>('suggest')
  const [recipients, setRecipients] = useState<Recipient[]>([])
  const [gifts, setGifts] = useState<GiftRecord[]>([])
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setReady(true)
    })
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  const reload = useCallback(async () => {
    try {
      const [r, g] = await Promise.all([listRecipients(), listGifts()])
      setRecipients(r)
      setGifts(g)
      setLoadError('')
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : String(e))
    }
  }, [])

  const signedIn = isDemo || !!session
  useEffect(() => {
    if (signedIn) reload()
  }, [signedIn, reload])

  if (!ready) return <div className="splash">🎁</div>
  if (!signedIn) return <Login />

  return (
    <div className="app">
      <header className="top">
        <h1>🎁 Quà Tặng</h1>
        {supabase && (
          <button className="link" onClick={() => supabase!.auth.signOut()}>
            Đăng xuất
          </button>
        )}
      </header>
      {isDemo && <div className="demo">Chế độ thử: dữ liệu chỉ lưu trên trình duyệt này, chưa có AI.</div>}
      {loadError && <div className="error banner">Lỗi tải dữ liệu: {loadError}</div>}

      <main>
        {tab === 'suggest' && <SuggestPage recipients={recipients} gifts={gifts} onGiftSaved={(g) => setGifts([g, ...gifts])} />}
        {tab === 'people' && <RecipientsPage recipients={recipients} gifts={gifts} onChange={reload} />}
        {tab === 'history' && <HistoryPage recipients={recipients} gifts={gifts} onChange={reload} />}
      </main>

      <nav className="tabs">
        <button className={tab === 'suggest' ? 'on' : ''} onClick={() => setTab('suggest')}>
          <span>✨</span>Gợi ý
        </button>
        <button className={tab === 'people' ? 'on' : ''} onClick={() => setTab('people')}>
          <span>👨‍👩‍👧</span>Người nhận
        </button>
        <button className={tab === 'history' ? 'on' : ''} onClick={() => setTab('history')}>
          <span>📜</span>Đã tặng
        </button>
      </nav>
    </div>
  )
}
