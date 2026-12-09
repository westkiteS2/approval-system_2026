'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { canManageUsers, useAuthState } from '@/lib/auth'

type MenuIconName =
  | 'document'
  | 'folder'
  | 'check'
  | 'message'
  | 'send'
  | 'archive'
  | 'users'
  | 'book'

function MenuIcon({ name }: { name: MenuIconName }) {
  const common = {
    width: 27,
    height: 27,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  }

  const icons = {
    document: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8M8 17h8" />
      </>
    ),
    folder: (
      <>
        <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="M3 10h18" />
      </>
    ),
    check: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    message: (
      <>
        <path d="M21 11.5a8.5 8.5 0 0 1-9 8.5 9 9 0 0 1-4-.9L3 21l1.9-4.5A8 8 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5z" />
      </>
    ),
    send: (
      <>
        <path d="m22 2-7 20-4-9-9-4z" />
        <path d="M22 2 11 13" />
      </>
    ),
    archive: (
      <>
        <rect x="3" y="4" width="18" height="5" rx="1" />
        <path d="M5 9v11h14V9M10 13h4" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    book: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <path d="M8 7h8M8 11h8" />
      </>
    ),
  }

  return <svg {...common}>{icons[name]}</svg>
}

export default function HomeMenu() {
  const router = useRouter()
  const { user, isLoggedIn, loading } = useAuthState()

  function handleProtectedClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!isLoggedIn) {
      event.preventDefault()
      alert('로그인이 필요한 서비스입니다.')
      router.push('/auth')
    }
  }

  return (
    <>
      <div className={isLoggedIn ? 'login-notice hidden' : 'login-notice'}>
        <p>
          {loading
            ? '로그인 상태를 확인하고 있어요.'
            : '로그인 후 업무 서비스를 이용할 수 있습니다.'}
        </p>
        {!isLoggedIn && <Link href="/auth">로그인하기</Link>}
      </div>

      <div className="menu-grid">
        <Link
          href="/documents/new"
          className="menu-box send-box protected-menu"
          onClick={handleProtectedClick}
        >
          <span className="menu-icon">
            <MenuIcon name="document" />
          </span>
          <h2>문서 작성</h2>
          <p>기안서·지출결의서·휴가신청서를 작성하고 결재를 요청합니다.</p>
        </Link>

        <Link
          href="/documents"
          className="menu-box document-box protected-menu"
          onClick={handleProtectedClick}
        >
          <span className="menu-icon">
            <MenuIcon name="folder" />
          </span>
          <h2>내 문서함</h2>
          <p>작성·상신한 문서와 진행 상태를 확인합니다.</p>
        </Link>

        <Link
          href="/documents?tab=INBOX"
          className="menu-box approval-box protected-menu"
          onClick={handleProtectedClick}
        >
          <span className="menu-icon">
            <MenuIcon name="check" />
          </span>
          <h2>결재 대기 문서</h2>
          <p>내가 결재할 차례인 문서를 확인합니다.</p>
        </Link>

        <Link
          href="/messenger"
          className="menu-box messenger-box protected-menu"
          onClick={handleProtectedClick}
        >
          <span className="menu-icon">
            <MenuIcon name="message" />
          </span>
          <h2>메신저</h2>
          <p>동료와 종단간 암호화된 1:1 메시지를 주고받습니다.</p>
        </Link>

        <Link
          href="/send"
          className="menu-box file-box protected-menu"
          onClick={handleProtectedClick}
        >
          <span className="menu-icon">
            <MenuIcon name="send" />
          </span>
          <h2>파일 전송</h2>
          <p>여러 파일을 여러 사람에게 암호화해서 안전하게 보냅니다.</p>
        </Link>

        <Link
          href="/files"
          className="menu-box filebox-box protected-menu"
          onClick={handleProtectedClick}
        >
          <span className="menu-icon">
            <MenuIcon name="archive" />
          </span>
          <h2>파일함</h2>
          <p>주고받은 파일과 수신 확인 상태를 한눈에 봅니다.</p>
        </Link>

        {canManageUsers(user) && (
          <Link href="/admin" className="menu-box admin-box">
            <span className="menu-icon">
              <MenuIcon name="users" />
            </span>
            <h2>조직 관리</h2>
            <p>
              가입 승인, 직급 변경
              {user?.role === 'SUPER_ADMIN' ? ', 부대표·관리자 지정' : ''}을
              합니다.
            </p>
          </Link>
        )}

        {/* 로그인 없이 이용 가능한 사용 설명서 */}
        <Link href="/manual" className="menu-box manual-box">
          <span className="menu-icon">
            <MenuIcon name="book" />
          </span>
          <h2>사용 설명서</h2>
          <p>nano system의 주요 기능과 서비스 이용 방법을 안내합니다.</p>
        </Link>
      </div>
    </>
  )
}
