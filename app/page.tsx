'use client'
import { useState } from 'react'

export default function Home() {
  const [text, setText] = useState('')

  const length = text.length

  const getMessage = () => {
    if (length === 0) return '何か入力してみて'
    if (length < 50) return 'ちょっと短い'
    if (length < 200) return 'ちょうどいい'
    return 'ちょっと長い'
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 gap-6">
      <h1 className="text-2xl font-bold">Text Counter</h1>


      <textarea
	className="w-full max-w-xl p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        rows={6}
        placeholder="ここに入力..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

	<button
  onClick={() => navigator.clipboard.writeText(text)}
  className="px-4 py-2 border rounded-lg"
>
		コピー
	</button>

      <div className="text-center">
        <p className="text-lg">文字数: {length}</p>
        <p className="text-gray-500">{getMessage()}</p>
      </div>
    </main>
  )
}
