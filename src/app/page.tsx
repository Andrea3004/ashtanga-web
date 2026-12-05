import Image from "next/image";
import { BrandFilm } from "@/components/BrandFilm";
import { CTAButton } from "@/components/CTAButton";
import { PracticeCard } from "@/components/PracticeCard";
import { GeneralScheduleSection, MysoreScheduleSection, ScheduleNotes } from "@/components/ScheduleSections";
import { Section } from "@/components/Section";
import { TrackedLink } from "@/components/TrackedLink";
import { externalLinks, practicePrograms, siteInfo, socialLinks, visitSteps } from "@/data/site";
import { NoticeBar } from "@/features/notices/components/NoticeBar";
import { NoticePopup } from "@/features/notices/components/NoticePopup";
import { getActiveNotice, getActivePopupNotice } from "@/features/notices/queries";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "서울 아쉬탕가 요가·마이솔 전문",
  description:
    "서울 서초구 아쉬탕가 요가 스튜디오에서 초보자 수업, 마이솔 클래스, 레드 클래스, 명상과 회원 전용 Practice App 안내를 확인하세요.",
  path: "/"
});

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [activeNotice, popupNotice] = await Promise.all([getActiveNotice("ko"), getActivePopupNotice("ko")]);

  return (
    <main>
      <NoticeBar language="ko" notice={activeNotice} />
      <NoticePopup language="ko" notice={popupNotice} />
      <section className="relative grid min-h-[calc(100svh-72px)] overflow-hidden text-text">
        <Image
          src="/images/ashtanga-shala-hero.png"
          alt="아침 햇살이 들어오는 고요한 아쉬탕가 요가 수련실"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,26,32,0.9),rgba(8,26,32,0.55)_56%,rgba(8,26,32,0.24)),linear-gradient(0deg,rgba(8,26,32,0.58),rgba(8,26,32,0.08)_48%)]" />
        <div className="relative z-10 flex max-w-3xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-20 lg:px-20 lg:pb-28">
          <p className="mb-4 text-xs font-black uppercase text-gold">{siteInfo.tagline}</p>
          <h1 className="text-[2rem] font-semibold leading-[1.22] tracking-[-0.02em] sm:text-4xl lg:text-5xl lg:leading-[1.15] lg:tracking-[-0.025em]">
            매일의 호흡을 쌓는 정통 아쉬탕가 수련
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-text/90 sm:mt-6 sm:text-lg">
            {siteInfo.address}에 위치한 {siteInfo.nameKo}입니다. 전통적인 마이솔 방식과 현대적 수업 구성을 
            조화롭게 운영하며, 몸과 호흡에 맞춰 꾸준히 이어갈 수 있도록 안내합니다.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <CTAButton
              href={externalLinks.kakaoTalk}
              analytics={{
                event: "trial_click",
                location: "hero",
                label: "1회 체험 문의",
                destination: "kakao"
              }}
            >
              1회 체험 문의
            </CTAButton>
            <CTAButton
              href="/schedule"
              variant="secondary"
              analytics={{ event: "schedule_click", location: "hero", label: "시간표 보기", destination: "internal" }}
            >
              시간표 보기
            </CTAButton>
            <CTAButton
              href={externalLinks.naverMap}
              variant="secondary"
              analytics={{
                event: "map_click",
                location: "hero",
                label: "위치 보기",
                destination: "map"
              }}
            >
              위치 보기
            </CTAButton>
            <CTAButton href="/practice#practice-app" variant="member">
              수련과 성장 기록
            </CTAButton>
          </div>
          <p className="mt-5 text-center text-xs font-medium text-gold">* 1회 체험은 유료 프로그램입니다.</p>
        </div>
      </section>

      <section aria-labelledby="brand-film-title" className="bg-soft px-5 py-8 sm:px-8 sm:py-12 lg:px-20">
        <div className="mx-auto grid max-w-4xl items-center gap-y-5 md:grid-cols-[300px_1fr] md:gap-x-12 lg:gap-x-20">
          <div className="text-center md:col-start-2 md:row-start-1 md:self-end md:text-left lg:hidden">
            <p className="text-xs font-black uppercase text-gold">ASHTANGA YOGA STUDIO · BRAND FILM</p>
            <h2 id="brand-film-title" className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em] text-text lg:text-3xl">전통을 지키고, 지혜를 나누다.</h2>
          </div>
          <div className="mx-auto w-full md:col-start-1 md:row-span-2 md:row-start-1 md:max-w-[300px]">
            <BrandFilm />
          </div>
          <p className="text-center text-sm font-medium text-gold md:col-start-2 md:row-start-2 md:self-start md:text-left lg:hidden">20년의 전통 · 24년의 수련 · 평생의 여정</p>
          <div className="hidden text-left lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block">
            <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-gold">OUR PHILOSOPHY · BRAND FILM</p>
            <h2 className="mt-5 text-[42px] font-bold leading-[1.2] tracking-[-0.02em] text-gold">
              전통을 지키고,<br />지혜를 나누다.
            </h2>
            <p className="mt-3 text-[15px] leading-6 text-muted">Preserving Tradition, Sharing Wisdom.</p>
            <hr className="my-6 border-0 border-t border-gold/40" />
            <p className="space-y-2 text-[30px] font-bold leading-[1.3] text-gold">
              <span className="block">20년의 전통</span>
              <span className="block">24년의 수련</span>
              <span className="block">평생의 여정</span>
            </p>
            <p className="mt-5 text-[15px] leading-6 text-muted">
              전통의 계승에서 깊이 있는 교육까지.<br />
              우리가 추구하는 수련의 가치를 만나보세요.
            </p>
          </div>
        </div>
      </section>

      <Section eyebrow="Practice" title="같은 순서 안에서 오늘의 몸을 관찰합니다">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <p className="max-w-2xl text-lg text-muted">
            아쉬탕가는 정해진 순서 안에서 호흡, 시선, 움직임을 연결하는 수련입니다. 빠르게 많은
            동작을 해내기보다, 꾸준한 반복 속에서 몸의 상태를 정확히 보는 태도를 중요하게 다룹니다.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {practicePrograms.map((program) => (
              <PracticeCard key={program.title} {...program} />
            ))}
          </div>
        </div>
      </Section>

      <Section eyebrow="Schedule" title="수업 구성별 시간표" className="bg-charcoal" tone="dark">
        <div className="grid gap-10">
          <GeneralScheduleSection />
          <MysoreScheduleSection />
          <ScheduleNotes />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <CTAButton
            href={externalLinks.reservationApp}
            analytics={{
              event: "reservation_app_click",
              location: "section",
              label: "예약앱에서 일정 확인",
              destination: "reservation_app"
            }}
          >
            예약앱에서 일정 확인
          </CTAButton>
          <CTAButton
            href={externalLinks.kakaoTalk}
            variant="secondary"
            analytics={{
              event: "kakao_click",
              location: "section",
              label: "방문 전 문의",
              destination: "kakao"
            }}
          >
            방문 전 문의
          </CTAButton>
        </div>
      </Section>

      <Section eyebrow="Connect" title="다양한 채널에서 아쉬탕가 요가 스튜디오를 만나보세요" className="bg-background">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {socialLinks.map((link) => (
            <TrackedLink
              key={link.title}
              href={link.href}
              analytics={
                link.href === externalLinks.naverMap
                  ? { event: "map_click", location: "section", label: link.title, destination: "map" }
                  : undefined
              }
              className="rounded-lg border border-line bg-surface p-5 transition hover:border-gold hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-4 focus-visible:outline-gold/30"
              target="_blank"
              rel="noopener noreferrer"
            >
              <h3 className="text-lg font-black text-gold">{link.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{link.description}</p>
            </TrackedLink>
          ))}
        </div>
      </Section>

      <Section eyebrow="First Visit" title="처음 오시는 분을 위한 안내" className="bg-background">
        <ol className="grid gap-4 md:grid-cols-3">
          {visitSteps.map((step, index) => (
            <li key={step.title} className="min-h-44 rounded-lg border border-line bg-paper p-6">
              <span className="text-sm font-black text-clay">0{index + 1}</span>
              <strong className="mt-5 block text-xl font-black text-ink">{step.title}</strong>
              <span className="mt-3 block text-muted">{step.body}</span>
            </li>
          ))}
        </ol>
      </Section>

      <section className="grid gap-10 bg-soft px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_0.7fr] lg:px-20 lg:py-28">
        <div>
          <p className="mb-3 text-xs font-black uppercase text-clay">Contact</p>
          <h2 className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink md:text-3xl lg:text-4xl">
            방문 전 편하게 문의하세요
          </h2>
          <p className="mt-5 max-w-2xl text-muted">
            처음 수련, 수업 시간, 등록 방법은 상담 문의 페이지를 클릭하세요.
          <span className="block mt-2">
    예약 앱 이용을 위해서는 회원가입이 필요합니다.
  </span>
</p>
        </div>
        <div className="rounded-lg border border-line bg-surface p-6 shadow-soft">
          <p className="text-lg font-black text-ink">수련 예약 및 상담</p>
          <p className="mt-3 text-muted">{siteInfo.businessHours}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <CTAButton
              href={externalLinks.reservationApp}
              variant="dark"
              className="w-full"
              analytics={{
                event: "reservation_app_click",
                location: "section",
                label: "수업 예약하기(회원전용)",
                destination: "reservation_app"
              }}
            >
              수업 예약하기(회원전용)
            </CTAButton>
            <CTAButton href="/contact" variant="dark" className="w-full">
              상담 문의 페이지
            </CTAButton>
          </div>
        </div>
      </section>
    </main>
  );
}
