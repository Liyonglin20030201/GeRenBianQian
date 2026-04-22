import { useState, useCallback } from 'react'
import useLocalStorage, { generateId } from './hooks/useLocalStorage'
import NoteList from './components/NoteList'
import NoteModal from './components/NoteModal'
import ConfirmDialog from './components/ConfirmDialog'
import Toast from './components/Toast'

function App() {
  // 使用自定义Hook管理本地存储
  const [notes, setNotes] = useLocalStorage('notes', [])

  // 模态框状态
  const [isModalOpen, setIsModalOpen] = useState(false)

  // 确认对话框状态
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false)
  const [noteToDelete, setNoteToDelete] = useState(null)

  // Toast状态
  const [toastVisible, setToastVisible] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [toastType, setToastType] = useState('success')

  // 显示Toast - 使用useCallback优化
  const showToast = useCallback((message, type = 'success') => {
    setToastMessage(message)
    setToastType(type)
    setToastVisible(true)
  }, [])

  // 关闭Toast - 使用useCallback优化
  const closeToast = useCallback(() => {
    setToastVisible(false)
  }, [])

  // 打开模态框
  const openModal = useCallback(() => {
    setIsModalOpen(true)
  }, [])

  // 关闭模态框
  const closeModal = useCallback(() => {
    setIsModalOpen(false)
  }, [])

  // 保存新便签
  const saveNote = useCallback(({ title, content }) => {
    const newNote = {
      id: generateId(),
      title: title,
      content: content,
      createdAt: new Date().toISOString()
    }

    setNotes([newNote, ...notes])
    closeModal()
    showToast('便签保存成功！', 'success')
  }, [notes, setNotes, closeModal, showToast])

  // 点击删除按钮 - 显示确认对话框
  const handleDeleteClick = useCallback((id) => {
    setNoteToDelete(id)
    setIsConfirmDialogOpen(true)
  }, [])

  // 确认删除
  const confirmDelete = useCallback(() => {
    if (noteToDelete) {
      setNotes(notes.filter(note => note.id !== noteToDelete))
      showToast('便签已删除', 'info')
    }
    setIsConfirmDialogOpen(false)
    setNoteToDelete(null)
  }, [noteToDelete, notes, setNotes, showToast])

  // 取消删除
  const cancelDelete = useCallback(() => {
    setIsConfirmDialogOpen(false)
    setNoteToDelete(null)
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 标题栏 */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">便签管理</h1>
            <button
              onClick={openModal}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              新建便签
            </button>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <NoteList
          notes={notes}
          onDelete={handleDeleteClick}
        />
      </main>

      {/* 新建便签模态框 */}
      <NoteModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={saveNote}
      />

      {/* 确认删除对话框 */}
      <ConfirmDialog
        isOpen={isConfirmDialogOpen}
        title="删除便签"
        message="确定要删除这张便签吗？此操作不可撤销。"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
        confirmText="删除"
        cancelText="取消"
      />

      {/* Toast提示 */}
      <Toast
        message={toastMessage}
        isVisible={toastVisible}
        onClose={closeToast}
        type={toastType}
        duration={3000}
      />
    </div>
  )
}

export default App
