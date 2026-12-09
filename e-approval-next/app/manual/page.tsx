import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: '사용 설명서 - nano system',
  description: 'nano system의 시스템 소개 및 주요 기능 사용 방법',
}

const features = [
  {
    number: '01',
    title: '문서 작성',
    description:
      '기안서, 지출결의서, 휴가신청서 등 업무에 필요한 문서를 작성하고 결재를 요청합니다.',
    steps: [
      '메인 화면에서 문서 작성을 선택합니다.',
      '작성할 문서의 종류를 선택합니다.',
      '제목과 문서 내용을 입력합니다.',
      '결재선을 확인하고 문서를 상신합니다.',
    ],
  },
  {
    number: '02',
    title: '내 문서함',
    description:
      '작성하거나 상신한 문서의 목록과 결재 진행 상태를 확인할 수 있습니다.',
    steps: [
      '메인 화면에서 내 문서함을 선택합니다.',
      '문서 목록에서 확인할 문서를 선택합니다.',
      '문서의 상세 내용과 결재 진행 상태를 확인합니다.',
      '필요한 경우 문서 상세 화면에서 제공되는 기능을 이용합니다.',
    ],
  },
  {
    number: '03',
    title: '결재 대기 문서',
    description:
      '현재 본인의 결재 순서에 해당하는 문서를 확인하고 승인 또는 반려할 수 있습니다.',
    steps: [
      '메인 화면에서 결재 대기 문서를 선택합니다.',
      '결재가 필요한 문서를 선택합니다.',
      '문서 내용과 첨부 자료를 확인합니다.',
      '결재 의견을 입력하고 승인 또는 반려를 진행합니다.',
    ],
  },
  {
    number: '04',
    title: '메신저',
    description: '조직 구성원과 암호화된 1:1 메시지를 주고받을 수 있습니다.',
    steps: [
      '메인 화면에서 메신저를 선택합니다.',
      '대화할 구성원을 선택합니다.',
      '메시지를 입력하고 전송합니다.',
      '기존 대화 내용과 새로운 메시지를 확인합니다.',
    ],
  },
  {
    number: '05',
    title: '파일 전송',
    description:
      '업무에 필요한 파일을 여러 수신자에게 암호화하여 안전하게 전달합니다.',
    steps: [
      '메인 화면에서 파일 전송을 선택합니다.',
      '전송할 파일을 선택합니다.',
      '파일을 받을 수신자를 지정합니다.',
      '전송 내용을 확인하고 파일을 전송합니다.',
    ],
  },
  {
    number: '06',
    title: '파일함',
    description: '주고받은 파일과 파일의 수신 확인 상태를 확인할 수 있습니다.',
    steps: [
      '메인 화면에서 파일함을 선택합니다.',
      '수신 또는 발신 파일 목록을 확인합니다.',
      '확인할 파일을 선택합니다.',
      '파일 정보와 수신 상태를 확인합니다.',
    ],
  },
  {
    number: '07',
    title: '조직 관리',
    description:
      '관리자 권한을 가진 사용자가 구성원의 가입 승인과 직급 및 조직 정보를 관리합니다.',
    steps: [
      '관리자 계정으로 로그인합니다.',
      '조직 관리 메뉴를 선택합니다.',
      '가입 승인 대기 사용자를 확인합니다.',
      '사용자 승인 및 조직 관련 관리 기능을 이용합니다.',
    ],
  },
  {
    number: '08',
    title: '인증서 관리',
    description:
      '인증서를 이용한 전자서명 기능을 통해 문서의 서명과 무결성을 확인합니다.',
    steps: [
      '로그인 후 인증서 메뉴를 선택합니다.',
      '인증서 등록 및 관련 설정을 확인합니다.',
      '필요한 경우 인증서 잠금을 해제합니다.',
      '문서 결재 과정에서 인증서 전자서명을 이용합니다.',
    ],
  },
]

export default function ManualPage() {
  return (
    <>
      <Header variant="default" />

      <main className="main manual-main">
        {/* 페이지 제목 */}
        <section className="manual-hero">
          <p className="manual-eyebrow">NANO SYSTEM / GUIDE</p>
          <h1>사용 설명서</h1>
          <p className="manual-description">
            새로운 업무 환경을 위한 스마트 전자결재 시스템, nano system의 주요
            기능과 이용 방법을 안내합니다.
          </p>
        </section>

        {/* 시스템 소개 */}
        <section className="manual-section">
          <div className="manual-section-heading">
            <span>01 / INTRODUCTION</span>
            <h2>nano system 소개</h2>
          </div>

          <p className="manual-intro">
            nano system은 차세대 디지털 업무 환경을 위한 통합 전자결재
            시스템입니다. 전자결재와 조직 간 협업을 하나로 연결하고, 파일 암호화
            및 인증서 전자서명을 통해 안전하고 효율적인 업무 환경을 제공합니다.
          </p>

          <div className="nano-concept-grid">
            <article className="nano-concept">
              <span className="concept-number">01</span>
              <h3>NANO System</h3>

              <ul>
                <li>
                  <strong>N (New)</strong>
                  <span>새로운 업무 혁신</span>
                </li>
                <li>
                  <strong>A (Agile)</strong>
                  <span>신속하고 유연한 결재</span>
                </li>
                <li>
                  <strong>N (Networked)</strong>
                  <span>유기적으로 연결되는 협업</span>
                </li>
                <li>
                  <strong>O (One)</strong>
                  <span>하나로 통합된 업무 시스템</span>
                </li>
              </ul>

              <p className="concept-summary">
                새로운 방식으로 업무를 혁신하고, 신속한 의사 결정과 유기적인
                협업을 통해 하나로 연결되는 통합 전자결재 시스템
              </p>
            </article>

            <article className="nano-concept">
              <span className="concept-number">02</span>
              <h3>NANO System</h3>

              <ul>
                <li>
                  <strong>N (New-generation)</strong>
                  <span>차세대 업무 환경</span>
                </li>
                <li>
                  <strong>A (Approval)</strong>
                  <span>전자결재 혁신</span>
                </li>
                <li>
                  <strong>N (Network)</strong>
                  <span>조직 간 연결과 협업</span>
                </li>
                <li>
                  <strong>O (Optimization)</strong>
                  <span>업무 프로세스 최적화</span>
                </li>
              </ul>

              <p className="concept-summary">
                차세대 디지털 기술을 기반으로 결재와 협업을 연결하고 업무
                프로세스를 최적화하는 스마트 전자결재 시스템
              </p>
            </article>
          </div>
        </section>

        {/* 주요 기능 안내 */}
        <section className="manual-section">
          <div className="manual-section-heading">
            <span>02 / USER GUIDE</span>
            <h2>주요 기능 사용 방법</h2>
            <p>nano system에서 제공하는 각 기능의 이용 방법을 확인하세요.</p>
          </div>

          <div className="manual-feature-list">
            {features.map((feature) => (
              <article
                className="manual-feature"
                key={feature.number}
                id={`feature-${feature.number}`}
              >
                <div className="feature-heading">
                  <span>{feature.number}</span>
                  <h3>{feature.title}</h3>
                </div>

                <p className="feature-description">{feature.description}</p>

                <ol>
                  {feature.steps.map((step, index) => (
                    <li key={index}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>

        {/* 이용 안내 */}
        <section className="manual-section">
          <div className="manual-section-heading">
            <span>03 / ACCOUNT GUIDE</span>
            <h2>계정 및 이용 안내</h2>
          </div>

          <div className="manual-account">
            <article>
              <h3>회원가입</h3>
              <p>
                서비스 이용을 위해 계정을 생성해야 합니다. 회원가입 시 아이디,
                비밀번호, 이름, 부서 및 직급을 입력합니다.
              </p>
            </article>

            <article>
              <h3>관리자 승인</h3>
              <p>
                일부 직급은 가입 후 관리자의 승인이 필요합니다. 승인이 완료된
                계정부터 로그인 및 업무 기능을 이용할 수 있습니다.
              </p>
            </article>

            <article>
              <h3>서비스 보안</h3>
              <p>
                파일 암호화와 인증서 기반 전자서명 등 보안 기능을 활용하여
                안전한 업무 처리를 지원합니다.
              </p>
            </article>
          </div>

          <p className="manual-warning">
            ※ 사용 설명서 열람은 로그인 없이 가능하며, 실제 문서 작성·결재 및
            업무 기능은 로그인 후 이용할 수 있습니다.
          </p>

          <div className="manual-action">
            <p>nano system을 시작해 보세요.</p>
            <Link href="/auth">로그인하기 →</Link>
          </div>
        </section>

        {/* 개발진 소개 */}
        <section className="manual-section manual-team">
          <div className="manual-section-heading">
            <span>04 / DEVELOPMENT TEAM</span>
            <h2>개발진 소개</h2>
          </div>

          <p className="team-university">중부대학교(고양) 정보보호학전공</p>

          <div className="team-members">
            <span>김가연</span>
            <span>조은수</span>
            <span>천서연</span>
            <span>최수민</span>
          </div>

          <div className="team-info">
            <div>
              <span>PROJECT GITHUB</span>
              <a
                href="https://github.com/westkiteS2/approval-system_2026"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/westkiteS2/approval-system_2026 ↗
              </a>
            </div>

            <div>
              <span>CONTACT & COLLABORATION</span>
              <a href="mailto:924princesses@gmail.com">
                924princesses@gmail.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
