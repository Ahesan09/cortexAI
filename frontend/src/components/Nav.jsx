import { MessageSquare } from 'lucide-react'
import { useSelector } from 'react-redux'

function Nav() {
const {selectedConversation}=useSelector(state=>state.conversation)
const {messages}=useSelector(state=>state.message)
  return (
<>
      {selectedConversation && (
        <div className='min-h-14 py-2 flex items-center gap-2.5 px-5 border-b border-white/[0.06] bg-[#0d0f14]'>
          <div className='flex items-center justify-center w-7 h-7 shrink-0 rounded-lg bg-indigo-500/10 border border-indigo-500/20'>
            <MessageSquare size={13} className="text-indigo-400" />
          </div>
          <div className='min-w-0 flex-1 text-[14px] font-semibold text-slate-100 tracking-tight break-words leading-snug'>
            {selectedConversation?.title || "New Chat"}
          </div>
          <div className='whitespace-nowrap shrink-0 text-[12px] font-medium text-slate-300 bg-white/[0.06] border border-white/[0.1] px-2.5 py-1 rounded-full'>
            {messages?.length} Messages
          </div>
        </div>
      )}
    </>
  )
}

export default Nav
