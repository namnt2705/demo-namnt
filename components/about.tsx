import { Card } from "@/components/ui/card"
import { Code, Palette, Rocket, Users } from "lucide-react"

export function About() {
  const features = [
    {
      icon: Code,
      title: "Phát triển Web",
      description: "Xây dựng website hiện đại, responsive và tối ưu hiệu suất",
    },
    {
      icon: Palette,
      title: "Thiết kế UI/UX",
      description: "Tạo ra trải nghiệm người dùng đẹp mắt và dễ sử dụng",
    },
    {
      icon: Rocket,
      title: "Tối ưu hóa",
      description: "Cải thiện tốc độ và hiệu suất cho website của bạn",
    },
    {
      icon: Users,
      title: "Tư vấn",
      description: "Hỗ trợ và tư vấn giải pháp công nghệ phù hợp",
    },
  ]

  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-foreground text-balance">Về tôi</h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Tôi là một nhà phát triển web và designer với hơn 5 năm kinh nghiệm trong việc tạo ra các sản phẩm số chất
            lượng cao. Đam mê của tôi là biến ý tưởng thành hiện thực thông qua công nghệ và thiết kế sáng tạo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow duration-300 border-border bg-card">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-card-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
