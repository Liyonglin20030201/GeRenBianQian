import { useMemo } from 'react'

// 截取内容预览
const getContentPreview = (content, maxLength = 100) => {
  if (!content || content.length === 0) return null
  if (content.length <= maxLength) return content
  return content.substring(0, maxLength) + '...'
}

function NoteCard({ note, onDelete }) {
  // 使用useMemo缓存日期格式化结果，避免每次渲染重复计算
  const formattedDate = useMemo(() => {
    return new Date(note.createdAt).toLocaleString('zh-CN')
  }, [note.createdAt])

  // 使用useMemo缓存内容预览
  const contentPreview = useMemo(() => {
    return getContentPreview(note.content)
  }, [note.content])

  return (
    <div
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden border border-gray-100"
    >
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-semibold text-gray-800 flex-1 pr-2 line-clamp-2">
            {note.title}
          </h3>
          <button
            onClick={() => onDelete(note.id)}
            className="text-gray-400 hover:text-red-500 transition-colors duration-200 p-1 rounded hover:bg-red-50"
            title="删除便签"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">
          {contentPreview ? (
            contentPreview
          ) : (
            <span className="text-gray-400 italic">无内容</span>
          )}
        </p>
      </div>
      <div className="bg-gray-50 px-5 py-3 text-xs text-gray-500 border-t border-gray-100">
        {formattedDate}
      </div>
    </div>
  )
}

export default NoteCard
