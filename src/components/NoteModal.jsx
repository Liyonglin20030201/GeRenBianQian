import { useState, useEffect, useRef } from 'react'

// 定义长度限制
const TITLE_MAX_LENGTH = 100
const CONTENT_MAX_LENGTH = 2000

function NoteModal({ isOpen, onClose, onSave }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [titleError, setTitleError] = useState('')
  const [contentError, setContentError] = useState('')

  // 用于追踪是否是第一次渲染
  const isFirstRender = useRef(true)

  // 重置表单状态
  const resetForm = () => {
    setTitle('')
    setContent('')
    setTitleError('')
    setContentError('')
  }

  // 当isOpen从false变为true时，重置表单
  useEffect(() => {
    // 跳过第一次渲染
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    if (isOpen) {
      resetForm()
    }
  }, [isOpen])

  // 处理关闭模态框
  const handleClose = () => {
    resetForm()
    onClose()
  }

  // 处理标题输入变化
  const handleTitleChange = (e) => {
    const newTitle = e.target.value
    setTitle(newTitle)

    // 检查长度限制
    if (newTitle.length > TITLE_MAX_LENGTH) {
      setTitleError(`标题不能超过 ${TITLE_MAX_LENGTH} 个字符，当前已输入 ${newTitle.length} 个字符`)
    } else {
      setTitleError('')
    }
  }

  // 处理内容输入变化
  const handleContentChange = (e) => {
    const newContent = e.target.value
    setContent(newContent)

    // 检查长度限制
    if (newContent.length > CONTENT_MAX_LENGTH) {
      setContentError(`内容不能超过 ${CONTENT_MAX_LENGTH} 个字符，当前已输入 ${newContent.length} 个字符`)
    } else {
      setContentError('')
    }
  }

  // 处理保存
  const handleSave = () => {
    // 验证标题
    if (title.trim() === '') {
      setTitleError('请输入便签标题')
      return
    }

    // 验证长度限制
    if (title.length > TITLE_MAX_LENGTH) {
      setTitleError(`标题不能超过 ${TITLE_MAX_LENGTH} 个字符`)
      return
    }

    if (content.length > CONTENT_MAX_LENGTH) {
      setContentError(`内容不能超过 ${CONTENT_MAX_LENGTH} 个字符`)
      return
    }

    // 调用保存回调
    onSave({
      title: title.trim(),
      content: content
    })

    // 关闭模态框并重置表单
    handleClose()
  }

  // 如果模态框未打开，不渲染任何内容
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
        <div className="flex justify-between items-center p-5 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800">新建便签</h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1 rounded hover:bg-gray-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-5 space-y-5">
          <div>
            <label htmlFor="noteTitle" className="block text-sm font-medium text-gray-700 mb-2">
              标题 <span className="text-red-500">*</span>
              <span className="text-gray-400 ml-2">({title.length}/{TITLE_MAX_LENGTH})</span>
            </label>
            <input
              id="noteTitle"
              type="text"
              value={title}
              onChange={handleTitleChange}
              placeholder="输入便签标题..."
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 ${
                titleError ? 'border-red-500' : 'border-gray-300'
              }`}
              autoFocus
            />
            {titleError && (
              <p className="mt-2 text-sm text-red-600">{titleError}</p>
            )}
          </div>
          <div>
            <label htmlFor="noteContent" className="block text-sm font-medium text-gray-700 mb-2">
              内容
              <span className="text-gray-400 ml-2">({content.length}/{CONTENT_MAX_LENGTH})</span>
            </label>
            <textarea
              id="noteContent"
              value={content}
              onChange={handleContentChange}
              placeholder="输入便签内容..."
              rows={6}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 resize-none ${
                contentError ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {contentError && (
              <p className="mt-2 text-sm text-red-600">{contentError}</p>
            )}
          </div>
        </div>
        <div className="flex justify-end gap-3 p-5 border-t border-gray-100 bg-gray-50 rounded-b-lg">
          <button
            onClick={handleClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-medium"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  )
}

export default NoteModal
