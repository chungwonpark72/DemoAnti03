import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Activity, CreditCard, Settings, Users, Home, LayoutDashboard, LogOut } from "lucide-react"

export default function DashboardPage() {
  // 사용 가능한 서비스 메뉴 데이터 목업
  const services = [
    { title: "사용자 관리", icon: Users, desc: "플랫폼 내 전체 사용자 및 권한을 관리합니다." },
    { title: "매출 및 트래픽 분석", icon: Activity, desc: "실시간 서비스 데이터와 통계를 시각화합니다." },
    { title: "결제 내역", icon: CreditCard, desc: "모든 트랜잭션 내역을 확인하고 환불을 처리합니다." },
    { title: "시스템 환경 설정", icon: Settings, desc: "서비스 전반의 기본 설정을 제어합니다." }
  ]

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* 1. 사이드바 (Navigation Menu) */}
      <aside className="w-64 bg-white border-r px-4 py-8 flex flex-col hidden md:flex">
        <div className="flex items-center gap-2 px-2 mb-8">
          <LayoutDashboard className="h-6 w-6 text-blue-600" />
          <span className="font-bold text-xl tracking-tight text-slate-900">DemoBoard</span>
        </div>
        
        <nav className="flex flex-col gap-2 flex-1">
          <Button variant="secondary" className="justify-start gap-3 w-full">
            <Home className="h-5 w-5" /> 메인 홈
          </Button>
          <Button variant="ghost" className="justify-start gap-3 w-full opacity-60">
            <Users className="h-5 w-5" /> 사용자 목록
          </Button>
          <Button variant="ghost" className="justify-start gap-3 w-full opacity-60">
            <Activity className="h-5 w-5" /> 애널리틱스
          </Button>
          <Button variant="ghost" className="justify-start gap-3 w-full opacity-60">
            <Settings className="h-5 w-5" /> 설정
          </Button>
        </nav>

        <Button variant="ghost" className="justify-start gap-3 w-full text-red-500 hover:text-red-700 hover:bg-red-50 mt-auto">
          <LogOut className="h-5 w-5" /> 로그아웃
        </Button>
      </aside>

      {/* 2. 메인 콘텐츠 (Service Grid) */}
      <main className="flex-1 p-6 md:p-10">
        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">환영합니다!</h1>
          <p className="text-slate-500 mt-2 text-lg">이용 가능한 서비스 메뉴를 선택해 업무를 시작하세요.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {services.map((service, idx) => (
             /* 서비스 메뉴 카드 */
            <Card key={idx} className="hover:shadow-md transition-shadow hover:border-blue-200 cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-lg font-bold text-slate-800">{service.title}</CardTitle>
                <service.icon className="h-5 w-5 text-blue-500" />
              </CardHeader>
              <CardContent className="mt-4">
                <p className="text-sm text-slate-500 leading-relaxed">{service.desc}</p>
                <Button className="w-full mt-6 bg-slate-900 hover:bg-blue-600 transition-colors" variant="default">해당 메뉴로 이동</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
