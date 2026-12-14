import { Link } from 'react-router-dom'
import { brandName } from '../lib/copy'

/** MVP: 3問診断は Should。スタブルートのみ。 */
export function DiagnosisPage() {
  return (
    <main className="section diagnosis-stub">
      <h1>雰囲気診断</h1>
      <p className="stub-badge">準備中</p>
      <p>
        合いそうなシナリオの雰囲気を絞る診断は、今後追加予定です。いまはスタブページです。
      </p>
      <p>
        <Link to="/">← {brandName} トップへ</Link>
      </p>
    </main>
  )
}
